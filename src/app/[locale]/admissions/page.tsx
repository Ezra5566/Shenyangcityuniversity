'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingBand, PageHero, PhotoStrip, SectionHead, Arrow } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';

type DateItem = { label: string; value: string; note: string };
type Program = {
  name: string;
  type: string;
  duration: string;
  language: string;
  graduation: string;
  certificate: string;
};
type DocumentItem = { name: string; requirement: string };
type Channel = { name: string; period: string; method: string };
type TuitionRow = { program: string; tuition: string; scholarship: string; payable: string };
type FeeItem = { item: string; amount: string; note: string };
type Room = { room: string; fee: string };

export default function AdmissionsPage() {
  const t = useTranslations('admissions');
  const home = useTranslations('home');
  const photoDetails = useTranslations('photoDetails');
  const locale = useLocale();

  const dates = t.raw('dates') as DateItem[];
  const programs = t.raw('programs') as Program[];
  const gradList = t.raw('gradList') as string[];
  const requirements = t.raw('requirementsList') as string[];
  const notAdmitted = t.raw('notAdmittedList') as string[];
  const documents = t.raw('documents') as DocumentItem[];
  const channels = t.raw('channels') as Channel[];
  const tuitionHeads = t.raw('tuitionHeads') as {
    program: string;
    tuition: string;
    scholarship: string;
    payable: string;
  };
  const tuition = t.raw('tuition') as TuitionRow[];
  const otherFees = t.raw('otherFees') as FeeItem[];
  const accommodationHeads = t.raw('accommodationHeads') as { room: string; fee: string };
  const rooms = t.raw('accommodation') as Room[];
  const accommodationNotes = t.raw('accommodationNotes') as string[];
  const processOne = t.raw('processOneSteps') as string[];
  const processTwo = t.raw('processTwoSteps') as string[];
  const registrationList = t.raw('registrationList') as string[];
  const visaList = t.raw('visaList') as string[];

  const languageProgram = programs[0];
  const degreeProgram = programs[1];
  const contactItems: LightboxItem[] = [
    { src: '/images/schooltrip.jpg', title: home('gallery4') },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={t('label')}
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        image="/images/students.jpg"
        imageAlt={t('heroAlt')}
        meta={[
          { label: t('metaIntakeLabel'), value: t('metaIntakeValue') },
          { label: t('metaApplyLabel'), value: t('metaApplyValue') },
          { label: t('metaAgencyLabel'), value: t('metaAgencyValue') },
          { label: t('metaRegistrationLabel'), value: t('metaRegistrationValue') },
        ]}
      />

      {/* Key dates */}
      <section id="dates" className="shell scroll-mt-28 pt-14 sm:pt-20">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {dates.map((date, i) => (
            <Reveal key={date.label} delay={i * 0.05}>
              <div className="flex h-full flex-col border-t border-line pt-5">
                <span className="font-mono text-[0.72rem] tracking-[0.18em] text-ink-3">
                  0{i + 1}
                </span>
                <p className="mt-3 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ink-3">
                  {date.label}
                </p>
                <p className="numeral mt-2 text-[1.45rem] leading-tight text-ink">{date.value}</p>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-2">{date.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-9 border-s-2 border-brand ps-4 text-[0.96rem] leading-relaxed text-ink-2">
          {t('datesDesc')}
        </p>
      </section>

      {/* Programmes */}
      <section id="programs" className="section scroll-mt-28 border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="02"
            label={t('programsLabel')}
            title={t('programsTitle')}
            description={t('programsDesc')}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {programs.map((program, i) => (
              <Reveal
                key={program.name}
                delay={(i % 2) * 0.05}
                className={i === 0 ? 'md:col-span-2' : ''}
              >
                <article className="card flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug text-ink">
                      {program.name}
                    </h3>
                    <span className="font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                      0{i + 1}
                    </span>
                  </div>
                  <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
                    {[
                      [t('programTypeLabel'), program.type],
                      [t('programDurationLabel'), program.duration],
                      [t('programLanguageLabel'), program.language],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                          {label}
                        </dt>
                        <dd className="mt-1.5 text-[0.98rem] text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="rounded-[6px] border border-line bg-paper p-6 sm:p-8">
              <h3 className="h3">{t('gradTitle')}</h3>
              <div className="mt-6 grid gap-8 lg:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                    {languageProgram?.name}
                  </p>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-2">
                    {languageProgram?.graduation}
                  </p>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-2">
                    <span className="font-medium text-ink">{t('programCertificateLabel')}: </span>
                    {languageProgram?.certificate}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                    {t('processTwoTitle')}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {gradList.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.96rem] leading-relaxed text-ink-2"
                      >
                        <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-jade" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-2">
                    <span className="font-medium text-ink">{t('programCertificateLabel')}: </span>
                    {degreeProgram?.certificate}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eligibility */}
      <section id="eligibility" className="section scroll-mt-28">
        <div className="shell">
          <SectionHead
            index="03"
            label={t('requirementsLabel')}
            title={t('requirementsTitle')}
            description={t('requirementsDesc')}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <ol className="min-w-0 border-t border-line lg:col-span-6">
              {requirements.map((requirement, i) => (
                <li key={requirement} className="flex gap-4 border-b border-line py-5">
                  <span className="shrink-0 pt-1 font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                    0{i + 1}
                  </span>
                  <p className="text-[0.98rem] leading-relaxed text-ink-2">{requirement}</p>
                </li>
              ))}
            </ol>

            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-[6px] border border-line bg-paper-2/70 p-6 sm:p-8">
                <h3 className="h3">{t('notAdmittedTitle')}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                  {t('notAdmittedIntro')}
                </p>
                <ol className="mt-5 space-y-4">
                  {notAdmitted.map((item, i) => (
                    <li key={item} className="flex gap-3">
                      <span className="shrink-0 pt-0.5 font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                        {i + 1}.
                      </span>
                      <p className="text-[0.93rem] leading-relaxed text-ink-2">{item}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section id="documents" className="section scroll-mt-28 border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="04"
            label={t('documentsLabel')}
            title={t('documentsTitle')}
            description={t('documentsDesc')}
          />

          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {documents.map((doc, i) => (
              <li key={doc.name} className="flex gap-4 border-t border-line py-5">
                <span className="numeral w-7 shrink-0 pt-0.5 text-[1.05rem] leading-none text-ink-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1rem] font-semibold leading-snug text-ink">{doc.name}</h3>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-2">{doc.requirement}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-s-2 border-brand ps-4 text-[0.96rem] leading-relaxed text-ink-2">
            {t('documentsNote')}
          </p>
        </div>
      </section>

      {/* How to apply */}
      <section id="apply" className="section scroll-mt-28">
        <div className="shell">
          <SectionHead
            index="05"
            label={t('applyLabel')}
            title={t('applyTitle')}
            description={t('applyDesc')}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {channels.map((channel, i) => (
              <Reveal key={channel.name} delay={i * 0.06}>
                <article className="card h-full p-6 sm:p-8">
                  <span className="font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                    0{i + 1}
                  </span>
                  <h3 className="h3 mt-4">{channel.name}</h3>
                  <p className="numeral mt-3 text-[1.35rem] leading-tight text-brand sm:text-[1.5rem]">
                    {channel.period}
                  </p>
                  <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-2">{channel.method}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2 rounded-[6px] border border-line bg-paper-2/70 p-5 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3">
              {t('namingLabel')}
            </span>
            <span className="text-[0.96rem] leading-relaxed text-ink">{t('namingRule')}</span>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="section scroll-mt-28 border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="06"
            label={t('feesLabel')}
            title={t('feesTitle')}
            description={t('feesDesc')}
          />

          <div className="mt-10 space-y-8">
            <Reveal className="overflow-hidden rounded-[6px] border border-line bg-paper">
              <div
                role="region"
                aria-label={t('feesTitle')}
                tabIndex={0}
                className="overflow-x-auto"
              >
                <table className="w-full min-w-[40rem] border-collapse text-start">
                  <thead>
                    <tr className="border-b border-line-strong">
                      <th
                        scope="col"
                        className="px-5 py-4 text-start font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                      >
                        {tuitionHeads.program}
                      </th>
                      {[tuitionHeads.tuition, tuitionHeads.scholarship, tuitionHeads.payable].map(
                        (head) => (
                          <th
                            key={head}
                            scope="col"
                            className="px-5 py-4 text-end font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                          >
                            {head}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {tuition.map((row) => (
                      <tr key={row.program} className="border-b border-line last:border-0">
                        <th
                          scope="row"
                          className="px-5 py-4 text-start text-[0.97rem] font-medium text-ink sm:px-6"
                        >
                          {row.program}
                        </th>
                        <td className="whitespace-nowrap px-5 py-4 text-end text-[0.95rem] tabular-nums text-ink-2 sm:px-6">
                          {row.tuition}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-end text-[0.95rem] tabular-nums text-ink-2 sm:px-6">
                          {row.scholarship}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-end text-[0.97rem] font-medium tabular-nums text-ink sm:px-6">
                          {row.payable}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <p className="text-[0.92rem] leading-relaxed text-ink-3">{t('tuitionNote')}</p>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="h3">{t('otherFeesTitle')}</h3>
                <div className="mt-4 space-y-4">
                  {otherFees.map((fee) => (
                    <div key={fee.item} className="card p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[1rem] font-semibold text-ink">{fee.item}</h4>
                        <span className="numeral text-[1.35rem] text-brand">{fee.amount}</span>
                      </div>
                      <p className="mt-2 text-[0.93rem] leading-relaxed text-ink-2">{fee.note}</p>
                    </div>
                  ))}
                </div>
                {accommodationNotes.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {accommodationNotes.map((note) => (
                      <li key={note} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-2">
                        <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-jade" />
                        {note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="min-w-0 overflow-hidden rounded-[6px] border border-line bg-paper">
                <div className="border-b border-line px-5 py-5 sm:px-6">
                  <h3 className="h3">{t('accommodationTitle')}</h3>
                  <p className="mt-1.5 text-[0.92rem] text-ink-2">{t('accommodationDesc')}</p>
                </div>
                <div
                  role="region"
                  aria-label={t('accommodationTitle')}
                  tabIndex={0}
                  className="overflow-x-auto"
                >
                  <table className="w-full min-w-[22rem] border-collapse">
                    <thead>
                      <tr className="border-b border-line-strong">
                        <th
                          scope="col"
                          className="px-5 py-3.5 text-start font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                        >
                          {accommodationHeads.room}
                        </th>
                        <th
                          scope="col"
                          className="px-5 py-3.5 text-end font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                        >
                          {accommodationHeads.fee}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {rooms.map((room) => (
                        <tr key={room.room} className="border-b border-line last:border-0">
                          <th
                            scope="row"
                            className="px-5 py-3.5 text-start text-[0.95rem] font-normal text-ink sm:px-6"
                          >
                            {room.room}
                          </th>
                          <td className="px-5 py-3.5 text-end text-[0.95rem] tabular-nums text-ink-2 sm:px-6">
                            {room.fee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* After you apply */}
      <section id="process" className="section scroll-mt-28">
        <div className="shell">
          <SectionHead
            index="07"
            label={t('processLabel')}
            title={t('processTitle')}
            description={t('processDesc')}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
            {[
              { title: t('processOneTitle'), steps: processOne },
              { title: t('processTwoTitle'), steps: processTwo },
            ].map((group) => (
              <div key={group.title}>
                <h3 className="h3 border-t border-line pt-5">{group.title}</h3>
                <ol className="mt-6">
                  {group.steps.map((step, i) => (
                    <li key={step} className="relative flex gap-4 pb-5 last:pb-0">
                      {i < group.steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[0.95rem] top-8 h-full w-px bg-line"
                        />
                      )}
                      <span className="numeral relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-[0.78rem] text-ink">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="pt-1 text-[0.96rem] leading-relaxed text-ink-2">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <h3 className="h3">{t('registrationTitle')}</h3>
                <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                  {t('registrationPeriodLabel')}
                </p>
                <p className="numeral mt-1 text-[1.45rem] leading-tight text-brand">
                  {t('registrationPeriod')}
                </p>
                <ul className="mt-5 space-y-3">
                  {registrationList.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-2">
                      <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-jade" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="card h-full p-6 sm:p-8">
                <h3 className="h3">{t('visaTitle')}</h3>
                <ul className="mt-5 space-y-4">
                  {visaList.map((item) => (
                    <li key={item} className="text-[0.95rem] leading-relaxed text-ink-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <p className="mt-9 border-s-2 border-brand ps-4 text-[0.96rem] leading-relaxed text-ink-2">
            {t('quotaNote')}
          </p>
        </div>
      </section>

      {/* Campus gallery */}
      <section className="shell pb-10 sm:pb-14" aria-label={home('galleryLabel')}>
        <PhotoStrip
          label={photoDetails('groupStudents')}
          items={[
            {
              src: '/images/campus/campus-students-walk.jpg',
              caption: photoDetails('campusWalk'),
            },
            {
              src: '/images/campus/thousand-person-dinner.jpg',
              caption: photoDetails('thousandDinner'),
            },
            {
              src: '/images/campus/library-students.jpg',
              caption: photoDetails('libraryStudents'),
            },
          ]}
        />
      </section>

      {/* Contact */}
      <section className="pb-6">
        <div className="shell">
          <Reveal>
            <div className="grid gap-0 overflow-hidden rounded-[var(--radius)] border border-line bg-paper lg:grid-cols-[1.05fr_1fr]">
              <div className="relative min-h-[15rem] overflow-hidden lg:min-h-[22rem]">
                <Image
                  src="/images/schooltrip.jpg"
                  alt={home('gallery4')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <PhotoTrigger items={contactItems} index={0} label={t('contactTitle')} />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="eyebrow">{t('contactTitle')}</p>
                <h2 className="h2 mt-4 max-w-[18ch]">{t('contactDesc')}</h2>
                <dl className="mt-6 space-y-4 border-t border-line pt-5">
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                      {t('contactPhoneLabel')}
                    </dt>
                    <dd className="mt-1 text-[0.98rem] text-ink">
                      <a href="tel:+862489597619" className="link-quiet">
                        {t('contactPhone')}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                      {t('contactEmailLabel')}
                    </dt>
                    <dd className="mt-1 text-[0.98rem] text-ink">
                      <a href={`mailto:${t('contactEmail')}`} className="link-quiet break-all">
                        {t('contactEmail')}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                      {t('contactAddressLabel')}
                    </dt>
                    <dd className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">
                      {t('contactAddress')}
                    </dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={`/${locale}/contact`} className="btn btn--primary group">
                    {t('ctaPrimary')}
                    <Arrow />
                  </Link>
                  <Link href={`/${locale}/programs`} className="btn btn--ghost">
                    {home('allPrograms')}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingBand
        eyebrow={t('ctaEyebrow')}
        title={t('ctaTitle')}
        description={t('ctaDesc')}
        image="/images/naturalBeauty1.jpg"
        primary={{ href: `/${locale}/contact`, label: t('ctaPrimary') }}
      />
    </div>
  );
}
