'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { PageHero, PhotoStrip, SectionHead } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ContactPage() {
  const t = useTranslations('contact');
  const home = useTranslations('home');
  const photoDetails = useTranslations('photoDetails');
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const phoneHref = `tel:${t('phone').replace(/[^\d+]/g, '')}`;
  const email = t('email');

  const locationItems: LightboxItem[] = [
    { src: '/images/campus/campus-gate-roses.jpg', title: t('locationAlt') },
  ];
  const mapItems: LightboxItem[] = [
    { src: '/images/campus/campus-map.jpg', title: t('mapAlt'), detail: t('mapCaption') },
  ];

  const details = [
    { label: t('addressLabel'), value: t('address'), href: null as string | null },
    { label: t('phoneLabel'), value: t('phone'), href: phoneHref },
    { label: t('emailLabel'), value: email, href: `mailto:${email}` },
    { label: t('phone2Label'), value: t('phone2'), href: null as string | null },
  ];

  const buildMailto = (data: typeof form) => {
    const subject = encodeURIComponent(data.subject || t('form.subjectPlaceholder'));
    const body = encodeURIComponent(
      `${data.message}\n\n— ${data.name}${data.email ? ` (${data.email})` : ''}`,
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const href = buildMailto(form);
    setMailtoHref(href);
    setSubmitted(true);
    window.location.href = href;
  };

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={t('label')}
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        image="/images/campus/crystal-palace-rose.jpg"
        imageAlt={t('heroAlt')}
        meta={[
          { label: t('metaPhoneLabel'), value: t('metaPhoneValue') },
          { label: t('metaEmailLabel'), value: t('metaEmailValue') },
          { label: t('metaCity'), value: t('metaCityValue') },
          { label: t('metaIntake'), value: t('metaIntakeValue') },
        ]}
      />

      {/* Details */}
      <section className="shell pt-14 sm:pt-20">
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="border-t border-line pt-5">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3">
                  {item.label}
                </dt>
                <dd className="mt-3 text-[0.98rem] leading-relaxed text-ink">
                  {item.href ? (
                    <a href={item.href} className="link-quiet break-words">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Form + location */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHead
                index="02"
                label={t('formLabel')}
                title={t('formTitle')}
                description={t('formDesc')}
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="mt-10 rounded-[6px] border border-line bg-paper-2 p-8 sm:p-10"
                  >
                    <span className="seal">邮</span>
                    <p className="h3 mt-5">{t('form.thanks')}</p>
                    <p className="body-copy mt-2 max-w-md">{t('form.success')}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={mailtoHref} className="btn btn--primary">
                        {t('form.submit')}
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="btn btn--ghost"
                      >
                        {t('form.again')}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="name" className="field-label">
                        {t('form.name')}
                      </label>
                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={update}
                        required
                        autoComplete="name"
                        className="field"
                        placeholder={t('form.namePlaceholder')}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        {t('form.email')}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update}
                        required
                        autoComplete="email"
                        className="field"
                        placeholder="name@example.com"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="subject" className="field-label">
                        {t('form.subject')}
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={update}
                        required
                        className="field"
                        placeholder={t('form.subjectPlaceholder')}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="field-label">
                        {t('form.message')}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={update}
                        required
                        className="field resize-none"
                        placeholder={t('form.placeholder')}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn btn--primary">
                        {t('form.submit')}
                      </button>
                      <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-3">
                        {t('form.privacy')}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <aside className="lg:col-span-5">
              <Reveal>
                <div className="media media-zoom aspect-[4/3]">
                  <Image
                    src="/images/campus/campus-gate-roses.jpg"
                    alt={t('locationAlt')}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <PhotoTrigger items={locationItems} index={0} label={t('locationLabel')} />
                </div>
                <div className="mt-5 border-t border-line pt-5">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3">
                    {t('locationLabel')}
                  </p>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-ink">{t('address')}</p>
                  <a
                    href="https://www.shenyangcu.edu.cn"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-quiet mt-3 inline-block text-[0.9rem]"
                  >
                    shenyangcu.edu.cn
                  </a>
                </div>

                <div className="mt-8 rounded-[6px] border border-line bg-paper-2/70 p-6">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3">
                    {t('applyChannelsLabel')}
                  </p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                    {t('applyChannels')}
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Campus map */}
      <section className="shell pb-12 sm:pb-16" aria-label={t('mapLabel')}>
        <Reveal>
          <figure>
            <div className="media media-zoom">
              <Image
                src="/images/campus/campus-map.jpg"
                alt={t('mapAlt')}
                width={1800}
                height={1250}
                sizes="(max-width: 1400px) 100vw, 1300px"
                className="h-auto w-full"
              />
              <PhotoTrigger items={mapItems} index={0} label={t('mapLabel')} />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-3">
              <span>{t('mapCaption')}</span>
              <span>{t('mapLabel')}</span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Campus gallery */}
      <section className="shell pb-14 sm:pb-20" aria-label={home('galleryLabel')}>
        <PhotoStrip
          label={photoDetails('groupCampus')}
          items={[
            {
              src: '/images/campus/crystal-palace-rose.jpg',
              caption: photoDetails('rotundaRose'),
            },
            { src: '/images/campus/campus-gate-roses.jpg', caption: photoDetails('gateRoses') },
            { src: '/images/campus/lotus-dusk.jpg', caption: photoDetails('lotusDusk') },
          ]}
        />
      </section>
    </div>
  );
}
