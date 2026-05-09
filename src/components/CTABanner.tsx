'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';

export const CTABanner = () => {
  const t = useTranslations('HomePage');
  const tNav = useTranslations('RootLayout');

  return (
    <section className="to-brand-950 relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-900 py-20">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-accent-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-brand-500/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
        >
          {t('cta_title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-lg text-brand-200"
        >
          {t('cta_subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/contact/"
            className="mt-8 inline-block rounded-lg bg-accent-500 px-10 py-4 text-base font-semibold text-brand-900 shadow-lg shadow-accent-500/25 transition hover:-translate-y-0.5 hover:bg-accent-400 hover:shadow-accent-400/30"
          >
            {tNav('get_quote')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
