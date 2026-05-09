import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CategoryCard } from '@/components/CategoryCard';
import { SectionHeading } from '@/components/SectionHeading';

type ProductsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: ProductsPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'ProductsPage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function ProductsPage(props: ProductsPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ProductsPage' });
  const tHome = await getTranslations({ locale, namespace: 'HomePage' });

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('title')} subtitle={t('subtitle')} />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <CategoryCard
            href="/products/wooden-windows/"
            title={tHome('wooden_windows_title')}
            description={tHome('wooden_windows_desc')}
            image="/assets/images/placeholders/category-wooden-windows.svg"
          />
          <CategoryCard
            href="/products/wooden-cabinets/"
            title={tHome('wooden_cabinets_title')}
            description={tHome('wooden_cabinets_desc')}
            image="/assets/images/placeholders/category-wooden-cabinets.svg"
          />
        </div>
      </div>
    </section>
  );
}
