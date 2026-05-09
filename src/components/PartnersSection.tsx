'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const partners = [
  'Hermès',
  'Cartier',
  'Dior',
  'Chanel',
  'Gucci',
  'Prada',
  'Tiffany',
  'Bulgari',
  'Montblanc',
  'Burberry',
];

export const PartnersSection = () => {
  const t = useTranslations('HomePage');

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium tracking-wider text-brand-400 uppercase"
        >
          {t('partners_title')}
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((partner, index) => (
            <motion.span
              key={partner}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="text-xl font-semibold text-brand-300 transition hover:text-brand-500"
            >
              {partner}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};
