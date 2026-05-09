import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MaterialCompareClient } from './_components/MaterialCompareClient';

type MaterialComparePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: MaterialComparePageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'MaterialCompare' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function MaterialComparePage(props: MaterialComparePageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'MaterialCompare' });

  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-brand-900 sm:text-4xl">{t('page_title')}</h1>
          <p className="mt-3 text-lg text-brand-600">{t('page_subtitle')}</p>
        </div>
        <div className="mt-12">
          <MaterialCompareClient />
        </div>
      </div>
    </section>
  );
}
