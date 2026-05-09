'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

export const CategoryCard = (props: {
  href: string;
  title: string;
  description: string;
  image: string;
}) => {
  const t = useTranslations('HomePage');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Link
        href={props.href}
        className="group block overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:shadow-xl"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-brand-50">
          <Image
            src={props.image}
            alt={props.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-brand-900 transition group-hover:text-brand-600">
            {props.title}
          </h3>
          <p className="mt-2 text-brand-600">{props.description}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500 transition group-hover:gap-2">
            {t('hero_cta')}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </Link>
    </motion.div>
  );
};
