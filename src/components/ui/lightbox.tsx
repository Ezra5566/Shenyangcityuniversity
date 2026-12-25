'use client';

import Image from 'next/image';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export type LightboxItem = {
  src: string;
  title: string;
  detail?: string;
};

type LightboxState = {
  items: LightboxItem[];
  index: number;
  label?: string;
} | null;

type LightboxContextValue = {
  open: (items: LightboxItem[], index: number, label?: string) => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);
const EASE = [0.16, 1, 0.3, 1] as const;

export function useLightbox() {
  const context = useContext(LightboxContext);
  if (!context) {
    throw new Error('useLightbox must be used inside LightboxProvider');
  }
  return context;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const t = useTranslations('lightbox');
  const reduce = useReducedMotion();
  const [state, setState] = useState<LightboxState>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((items: LightboxItem[], index: number, label?: string) => {
    if (items.length === 0) return;
    const safeIndex = Math.min(Math.max(index, 0), items.length - 1);
    restoreFocus.current = document.activeElement as HTMLElement | null;
    setState({ items, index: safeIndex, label });
  }, []);

  const close = useCallback(() => setState(null), []);

  const step = useCallback((delta: number) => {
    setState((current) => {
      if (!current) return current;
      const next = (current.index + delta + current.items.length) % current.items.length;
      return { ...current, index: next };
    });
  }, []);

  useEffect(() => {
    if (!state) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowRight') {
        step(1);
      } else if (event.key === 'ArrowLeft') {
        step(-1);
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      restoreFocus.current?.focus?.();
    };
  }, [state, close, step]);

  const item = state ? state.items[state.index] : null;
  const total = state?.items.length ?? 0;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {state && item ? (
          <motion.div
            key="lightbox"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('viewer')}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="fixed inset-0 z-[110] flex flex-col bg-[#060913]/96 text-[#f6f2e9] backdrop-blur-md"
          >
            <button
              type="button"
              aria-label={t('close')}
              tabIndex={-1}
              onClick={close}
              className="absolute inset-0 z-0 cursor-zoom-out"
            />

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
              <div className="flex min-w-0 items-baseline gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/70">
                {state.label ? (
                  <>
                    <span className="truncate">{state.label}</span>
                    <span aria-hidden="true" className="h-px w-5 shrink-0 bg-white/30" />
                  </>
                ) : null}
                <span className="shrink-0 tabular-nums text-white/90">
                  {String(state.index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="relative z-10 inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 text-[0.82rem] text-white transition-colors hover:bg-white/15"
              >
                {t('close')}
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Image stage */}
            <div
              onClick={close}
              className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${item.src}-${state.index}`}
                  onClick={(event) => event.stopPropagation()}
                  initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="relative h-full max-h-[62vh] w-full max-w-6xl"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 90vw"
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {total > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label={t('previous')}
                    onClick={(event) => {
                      event.stopPropagation();
                      step(-1);
                    }}
                    className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#060913]/65 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:left-5"
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label={t('next')}
                    onClick={(event) => {
                      event.stopPropagation();
                      step(1);
                    }}
                    className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#060913]/65 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:right-5"
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              ) : null}
            </div>

            {/* Details */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-5 pt-3 text-center sm:px-8 sm:pb-7">
              <div className="mx-auto max-w-2xl">
                <p className="font-display text-[clamp(1.15rem,2.2vw,1.6rem)] leading-snug text-white">
                  {item.title}
                </p>
                {item.detail ? (
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-white/70">{item.detail}</p>
                ) : null}
                <p className="mt-2 hidden font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/45 sm:block">
                  {t('hint')}
                </p>
              </div>

              {total > 1 ? (
                <div className="mt-4 flex justify-center">
                  <div
                    aria-label={t('thumbnails')}
                    className="flex max-w-full items-center gap-2 overflow-x-auto px-1 pb-1"
                  >
                    {state.items.map((thumb, i) => (
                      <button
                        key={`${thumb.src}-${i}`}
                        type="button"
                        aria-label={`${thumb.title} (${i + 1} / ${total})`}
                        aria-current={i === state.index ? 'true' : undefined}
                        onClick={() => setState((current) => (current ? { ...current, index: i } : current))}
                        className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-[4px] border transition-all sm:h-12 sm:w-16 ${
                          i === state.index
                            ? 'border-white opacity-100'
                            : 'border-white/15 opacity-55 hover:opacity-90'
                        }`}
                      >
                        <Image
                          src={thumb.src}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

/**
 * Invisible full-area button that opens the photo viewer with its details.
 * Place it as the last child of a positioned media container.
 */
export function PhotoTrigger({
  items,
  index,
  label,
  className = '',
}: {
  items: LightboxItem[];
  index: number;
  label?: string;
  className?: string;
}) {
  const { open } = useLightbox();
  const t = useTranslations('lightbox');
  const item = items[index];
  if (!item) return null;

  return (
    <button
      type="button"
      onClick={() => open(items, index, label)}
      aria-label={`${t('open')}: ${item.title}`}
      className={`group/zoom absolute inset-0 z-10 block h-full w-full cursor-zoom-in ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#060913]/60 px-2.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 max-sm:opacity-100"
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
        </svg>
        <span className="hidden sm:inline">{t('open')}</span>
      </span>
    </button>
  );
}
