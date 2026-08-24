'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
};

const contactItems = [
  { key: 'address', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', extra: 'M15 11a3 3 0 11-6 0 3 3 0 016 0z', gradient: 'from-blue-500 to-blue-600' },
  { key: 'phone', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', extra: null, gradient: 'from-emerald-500 to-emerald-600' },
  { key: 'email', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', extra: null, gradient: 'from-violet-500 to-violet-600' },
  { key: 'officeHours', icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z', extra: null, gradient: 'from-amber-500 to-orange-600' },
];

const socialLinks = [
  { name: 'WeChat', icon: (<svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.045c.135 0 .242-.11.242-.246 0-.06-.024-.12-.04-.177l-.325-1.233a.492.492 0 01.178-.553C23.028 18.333 24 16.592 24 14.628c0-3.299-3.063-5.77-7.062-5.77zm-2.18 2.453c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982zm4.36 0c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982z" /></svg>) },
  { name: 'Weibo', icon: (<svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM20.196 9.4a7.72 7.72 0 00-3.156-2.317.617.617 0 00.422-1.021.613.613 0 00-1.001.168.614.614 0 00.371.829 6.48 6.48 0 012.694 1.923c1.835 2.278 1.747 5.236-.23 6.948a.624.624 0 00.355 1.106.614.614 0 00.443-.164c2.355-2.065 2.484-5.666.102-8.472z" /></svg>) },
  { name: 'YouTube', icon: (<svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>) },
];

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/naturalBeauty1.jpg"
            alt="SYCU Campus Contact"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-surface/90 via-surface/70 to-surface/50" />
        </div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <motion.div {...fadeInUp}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">{t('title')}</h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">{t('description')}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" {...staggerContainer}>
            {contactItems.map((item) => (
              <motion.div key={item.key} className="glass rounded-xl p-4 sm:p-6 text-center" {...fadeInUp}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                    {item.extra && <path strokeLinecap="round" strokeLinejoin="round" d={item.extra} />}
                  </svg>
                </div>
                <p className="text-xs sm:text-sm font-medium text-text mb-1">{t(`${item.key}Label` as any) || t(item.key as any)}</p>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{t(item.key as any)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12" {...staggerContainer}>
            {/* Contact Form */}
            <motion.div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border" {...fadeInUp}>
              <h2 className="text-2xl font-bold text-text mb-8">Send Us a Message</h2>

              {submitted ? (
                <motion.div className="flex flex-col items-center justify-center py-16" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-6 shadow-lg">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <p className="text-xl font-semibold text-text mb-2">Thank You!</p>
                  <p className="text-text-secondary text-center max-w-md">{t('form.success')}</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-all">Send Another Message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="relative">
                      <label htmlFor="name" className="block text-sm font-medium text-text mb-2">{t('form.name')}</label>
                      <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                        className={`w-full px-4 py-3 rounded-xl bg-surface-secondary border transition-all duration-200 text-text placeholder-text-secondary/50 focus:outline-none ${focused === 'name' ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}
                        placeholder="John Doe" aria-required="true" />
                    </div>
                    <div className="relative">
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-2">{t('form.email')}</label>
                      <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                        className={`w-full px-4 py-3 rounded-xl bg-surface-secondary border transition-all duration-200 text-text placeholder-text-secondary/50 focus:outline-none ${focused === 'email' ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}
                        placeholder="john@example.com" aria-required="true" />
                    </div>
                  </div>
                  <div className="relative">
                    <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">{t('form.subject')}</label>
                    <input id="subject" name="subject" type="text" required value={formData.subject} onChange={handleChange} onFocus={() => setFocused('subject')} onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 rounded-xl bg-surface-secondary border transition-all duration-200 text-text placeholder-text-secondary/50 focus:outline-none ${focused === 'subject' ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}
                      placeholder="Admission Inquiry" aria-required="true" />
                  </div>
                  <div className="relative">
                    <label htmlFor="message" className="block text-sm font-medium text-text mb-2">{t('form.message')}</label>
                    <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange} onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 rounded-xl bg-surface-secondary border transition-all duration-200 text-text placeholder-text-secondary/50 focus:outline-none resize-none ${focused === 'message' ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}
                      placeholder="Tell us how we can help you..." aria-required="true" />
                  </div>
                  <button type="submit" className="w-full px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-all hover-lift">
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map / Location Image */}
            <motion.div className="space-y-6" {...fadeInUp}>
              <div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border">
                <h2 className="text-2xl font-bold text-text mb-6">Our Location</h2>
                <div className="relative h-64 rounded-xl overflow-hidden bg-surface-secondary mb-4">
                  <Image
                    src="/images/naturalBeauty.jpg"
                    alt="SYCU Campus Location"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-semibold">Shenyang City University</p>
                    <p className="text-sm opacity-90">Sujiatun District, Shenyang, Liaoning</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary">{t('address')}</p>
              </div>

              <div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border">
                <h2 className="text-2xl font-bold text-text mb-4">Follow Us</h2>
                <p className="text-sm text-text-secondary mb-6">Stay connected with SYCU on social media</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a key={social.name} href="#" className="w-12 h-12 rounded-xl bg-surface-secondary text-text-secondary hover:text-primary hover:bg-primary/10 flex items-center justify-center transition-all" aria-label={social.name}>
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
