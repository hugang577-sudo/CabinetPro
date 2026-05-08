import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';

export const CTABanner = () => {
  const t = useTranslations('HomePage');
  const tNav = useTranslations('RootLayout');

  return (
    <section className="bg-gradient-to-r from-brand-800 to-brand-900 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{t('cta_title')}</h2>
        <p className="mt-4 text-lg text-brand-200">{t('cta_subtitle')}</p>
        <Link
          href="/contact/"
          className="mt-8 inline-block rounded-md bg-accent-500 px-8 py-3 text-base font-semibold text-brand-900 shadow-sm hover:bg-accent-400"
        >
          {tNav('get_quote')}
        </Link>
      </div>
    </section>
  );
};
