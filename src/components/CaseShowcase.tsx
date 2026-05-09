'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

const cases = [
  { image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80' },
  { image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80' },
  { image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
] as const;

export const CaseShowcase = (props: {
  title: string;
  subtitle: string;
  viewAllLabel: string;
  caseTitles: string[];
}) => (
  <section className="bg-brand-50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-brand-900">{props.title}</h2>
          <p className="mt-2 text-brand-600">{props.subtitle}</p>
        </motion.div>
        <Link
          href="/cases/"
          className="hidden text-sm font-medium text-brand-500 transition hover:text-brand-700 sm:inline-flex sm:items-center sm:gap-1"
        >
          {props.viewAllLabel}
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
        </Link>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((caseItem, index) => (
          <motion.div
            key={caseItem.image}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              href="/cases/"
              className="group block overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-100">
                <Image
                  src={caseItem.image}
                  alt={props.caseTitles[index] ?? ''}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-brand-900">{props.caseTitles[index]}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <Link
        href="/cases/"
        className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-brand-500 transition hover:text-brand-700 sm:hidden"
      >
        {props.viewAllLabel}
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
      </Link>
    </div>
  </section>
);
