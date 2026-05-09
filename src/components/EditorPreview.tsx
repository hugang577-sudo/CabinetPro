'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

export const EditorPreview = (props: {
  title: string;
  subtitle: string;
  features: string[];
  cta: string;
}) => (
  <section className="overflow-hidden py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-900 shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80"
            alt="3D Cabinet Editor"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10" />
          {/* Floating UI mockup overlay */}
          <div className="absolute right-4 bottom-4 left-4 rounded-lg bg-white/90 p-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="size-3 rounded-full bg-green-400" />
              <span className="text-xs font-medium text-brand-700">3D Preview Active</span>
              <div className="ml-auto flex gap-1">
                <div className="h-2 w-8 rounded-full bg-brand-200" />
                <div className="h-2 w-12 rounded-full bg-accent-300" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-brand-900 sm:text-4xl">{props.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-600">{props.subtitle}</p>
          <ul className="mt-8 space-y-4">
            {props.features.map((feature, index) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="bg-accent-100 text-accent-600 flex size-8 shrink-0 items-center justify-center rounded-full">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M3 8l4 4 6-6" />
                  </svg>
                </span>
                <span className="font-medium text-brand-700">{feature}</span>
              </motion.li>
            ))}
          </ul>
          <Link
            href="/cabinet-editor/"
            className="mt-10 inline-flex items-center gap-2 rounded-lg bg-brand-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 hover:shadow-brand-600/30"
          >
            {props.cta}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 10h12M12 6l4 4-4 4" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  </section>
);
