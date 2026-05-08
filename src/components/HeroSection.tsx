import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';

export const HeroSection = () => {
  const t = useTranslations('HomePage');

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 size-72 rounded-full bg-brand-300" />
        <div className="absolute bottom-10 left-10 size-48 rounded-full bg-accent-400" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
            {t('hero_title')}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-brand-700 sm:text-xl">
            {t('hero_subtitle')}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products/"
              className="rounded-md bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-600"
            >
              {t('hero_cta')}
            </Link>
            <Link
              href="/contact/"
              className="rounded-md border-2 border-brand-500 px-6 py-3 text-base font-semibold text-brand-700 hover:bg-brand-50"
            >
              {t('hero_cta_secondary')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
