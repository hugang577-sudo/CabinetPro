import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FeatureList } from '@/components/FeatureList';
import { ProductCard } from '@/components/ProductCard';
import { ProductGrid } from '@/components/ProductGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { SpecTable } from '@/components/SpecTable';
import { productCategories, specs } from '@/utils/products';

type CategoryPageProps = {
  params: Promise<{ locale: string; category: string }>;
};

export function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const { locale, category } = await props.params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'ProductCategoryPage' });

  return {
    title: t(cat.metaTitleKey),
    description: t(cat.metaDescriptionKey),
  };
}

export default async function ProductCategoryPage(props: CategoryPageProps) {
  const { locale, category } = await props.params;
  setRequestLocale(locale);

  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'ProductCategoryPage' });
  const tNav = await getTranslations({ locale, namespace: 'RootLayout' });
  const tProducts = await getTranslations({ locale, namespace: 'ProductsPage' });

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tNav('home_link'), href: '/' },
            { label: tProducts('title'), href: '/products/' },
            { label: t(cat.titleKey) },
          ]}
        />

        <h1 className="text-3xl font-bold text-brand-900 sm:text-4xl">{t(cat.titleKey)}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-brand-600">
          {t(cat.descriptionKey)}
        </p>

        <div className="mt-16">
          <SectionHeading title={t('products_title')} />
          <div className="mt-8">
            <ProductGrid>
              {cat.products.map((product) => (
                <ProductCard
                  key={product.nameKey}
                  title={t(product.nameKey)}
                  image={product.image}
                  href={`/products/${cat.slug}/${product.slug}/`}
                  price={product.priceRange}
                />
              ))}
            </ProductGrid>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading title={t('features_title')} />
          <div className="mt-8">
            <FeatureList features={cat.featureKeys.map((key) => t(key))} />
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading title={t('specs_title')} />
          <div className="mt-8 max-w-2xl">
            <SpecTable items={specs.map((s) => ({ label: t(s.labelKey), value: t(s.valueKey) }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
