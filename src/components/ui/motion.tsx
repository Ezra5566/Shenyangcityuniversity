'use client';

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionProps,
  type Variants,
} from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Reveal — the workhorse scroll entrance                              */
/* ------------------------------------------------------------------ */

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  blur?: boolean;
} & Omit<MotionProps, 'children' | 'initial' | 'animate' | 'whileInView'>;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
  blur = false,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-60px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Stagger container / item                                            */
/* ------------------------------------------------------------------ */

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function StaggerGroup({
  children,
  className,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : staggerParent}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SplitReveal — word-by-word (latin) / character-by-character (CJK)    */
/* ------------------------------------------------------------------ */

export function SplitReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  as = 'span',
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'span' | 'h1' | 'h2' | 'p';
}) {
  const isCjk = /[\u4e00-\u9fff]/.test(text);
  const units = isCjk ? Array.from(text.replace(/\s/g, '')) : text.split(' ');

  const words = units.map((unit, i) => (
    <span
      key={`${unit}-${i}`}
      aria-hidden="true"
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
    >
      <span className="word-rise" style={{ animationDelay: `${delay + i * stagger}s` }}>
        {unit}
        {!isCjk && i < units.length - 1 ? '\u00A0' : ''}
      </span>
    </span>
  ));

  if (as === 'h1') {
    return (
      <h1 className={className} aria-label={text}>
        {words}
      </h1>
    );
  }

  if (as === 'h2') {
    return (
      <h2 className={className} aria-label={text}>
        {words}
      </h2>
    );
  }

  if (as === 'p') {
    return (
      <p className={className} aria-label={text}>
        {words}
      </p>
    );
  }

  return (
    <span className={className} aria-label={text}>
      {words}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* CountUp                                                             */
/* ------------------------------------------------------------------ */

export function CountUp({
  value,
  className,
  duration = 1.8,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduce = useReducedMotion();
  const numeric = Number(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[\d.,]/g, '');
  const decimals = value.includes('.') ? 1 : 0;
  // Render the real figure in the server HTML and animate up from zero only
  // once the element is in view: no-JS, crawlers and interrupted animations
  // must never see a fabricated "0".
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || reduce || Number.isNaN(numeric)) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(numeric * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, numeric, duration, reduce]);

  if (Number.isNaN(numeric)) return <span className={className}>{value}</span>;

  const formatted = (display ?? numeric).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax image (next/image friendly wrapper)                        */
/* ------------------------------------------------------------------ */

export function Parallax({
  children,
  className,
  strength = 70,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength / 2, strength / 2]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={reduce ? undefined : { y, scale: 1 + strength / 240 }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll progress bar                                                 */
/* ------------------------------------------------------------------ */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-brand"
      style={{ scaleX }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Hover-lift magnetic wrapper                                         */
/* ------------------------------------------------------------------ */

export function HoverLift({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={reduce ? undefined : { y: -5 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
