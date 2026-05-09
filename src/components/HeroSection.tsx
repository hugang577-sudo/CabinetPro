'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

export const HeroSection = () => {
  const t = useTranslations('HomePage');

  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-brand-900">
      {/* Video background — desktop */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80"
        className="absolute inset-0 hidden size-full object-cover opacity-40 motion-reduce:hidden lg:block"
      >
        <source
          src="https://videos.pexels.com/video-files/7578550/7578550-uhd_2560_1440_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Mobile hero image */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80"
          alt="Wooden display cabinet"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/70 to-brand-900/40" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="mb-4 inline-block rounded-full border border-accent-400/30 bg-accent-500/10 px-4 py-1.5 text-sm font-medium text-accent-300">
              15+ {t('stat_years')}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {t('hero_title')}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="mt-6 text-lg leading-relaxed text-brand-200 sm:text-xl"
          >
            {t('hero_subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/products/"
              className="rounded-lg bg-accent-500 px-8 py-4 text-base font-semibold text-brand-900 shadow-lg shadow-accent-500/25 transition hover:bg-accent-400 hover:shadow-accent-400/30"
            >
              {t('hero_cta')}
            </Link>
            <Link
              href="/cabinet-editor/"
              className="rounded-lg border-2 border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:border-accent-400/50 hover:bg-white/10"
            >
              {t('hero_cta_design')}
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex items-center gap-6 border-t border-white/10 pt-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">2000+</div>
              <div className="text-xs text-brand-400">{t('stat_projects')}</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">500+</div>
              <div className="text-xs text-brand-400">{t('stat_clients')}</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">200+</div>
              <div className="text-xs text-brand-400">{t('stat_countries')}</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 motion-reduce:animate-none"
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          className="opacity-50"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
};
