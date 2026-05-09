'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/SectionHeading';

export const TestimonialsSection = () => {
  const t = useTranslations('HomePage');

  const testimonials = [
    {
      text: t('testimonial_1_text'),
      author: t('testimonial_1_author'),
      role: t('testimonial_1_role'),
    },
    {
      text: t('testimonial_2_text'),
      author: t('testimonial_2_author'),
      role: t('testimonial_2_role'),
    },
    {
      text: t('testimonial_3_text'),
      author: t('testimonial_3_author'),
      role: t('testimonial_3_role'),
    },
  ];

  return (
    <section className="bg-brand-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('testimonials_title')} subtitle={t('testimonials_subtitle')} />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-md"
            >
              {/* Quote mark */}
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                className="absolute -top-2 left-6 text-brand-100"
                fill="currentColor"
              >
                <path d="M10.7 27.3c-2.1-1.7-3.5-4.1-3.5-7.4 0-5.5 4-10.3 9.6-12.3l1.2 2.4c-5.1 2.3-6.1 5.5-6.4 7.7.5-.3 1.2-.4 1.9-.4 2.7 0 4.8 2.1 4.8 4.8 0 2.7-2.2 4.9-4.9 4.9-2.1 0-3.9-1.3-2.7.7zM26.4 27.3c-2.1-1.7-3.5-4.1-3.5-7.4 0-5.5 4-10.3 9.6-12.3l1.2 2.4c-5.1 2.3-6.1 5.5-6.4 7.7.5-.3 1.2-.4 1.9-.4 2.7 0 4.8 2.1 4.8 4.8 0 2.7-2.2 4.9-4.9 4.9-2.1 0-3.9-1.3-2.7.7z" />
              </svg>
              <p className="relative mt-4 leading-relaxed text-brand-700">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-600">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-900">{testimonial.author}</p>
                  <p className="text-xs text-brand-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
