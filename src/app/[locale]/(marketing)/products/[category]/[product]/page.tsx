import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FeatureList } from '@/components/FeatureList';
import { SectionHeading } from '@/components/SectionHeading';
import { SpecTable } from '@/components/SpecTable';
import { Link } from '@/libs/I18nNavigation';
import { productCategories } from '@/utils/products';

type ProductDetailPageProps = {
  params: Promise<{ locale: string; category: string; product: string }>;
};

export function generateStaticParams() {
  const params: { category: string; product: string }[] = [];
  for (const cat of productCategories) {
    for (const prod of cat.products) {
      params.push({ category: cat.slug, product: prod.slug });
    }
  }
  return params;
}

export async function generateMetadata(props: ProductDetailPageProps): Promise<Metadata> {
  const { locale, category, product } = await props.params;
  const cat = productCategories.find((c) => c.slug === category);
  const prod = cat?.products.find((p) => p.slug === product);
  if (!cat || !prod) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'ProductCategoryPage' });
  return {
    title: `${t(prod.nameKey)} - CabinetPro`,
    description: t(prod.descKey),
  };
}

export default async function ProductDetailPage(props: ProductDetailPageProps) {
  const { locale, category, product } = await props.params;
  setRequestLocale(locale);

  const cat = productCategories.find((c) => c.slug === category);
  const prod = cat?.products.find((p) => p.slug === product);
  if (!cat || !prod) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'ProductCategoryPage' });
  const tNav = await getTranslations({ locale, namespace: 'RootLayout' });
  const tProducts = await getTranslations({ locale, namespace: 'ProductsPage' });
  const tDetail = await getTranslations({ locale, namespace: 'ProductDetail' });

  const otherProducts = cat.products.filter((p) => p.slug !== product).slice(0, 3);

  return (
    <>
      {/* Hero section */}
      <section className="bg-brand-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: tNav('home_link'), href: '/' },
              { label: tProducts('title'), href: '/products/' },
              { label: t(cat.titleKey), href: `/products/${cat.slug}/` },
              { label: t(prod.nameKey) },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-lg">
              <Image
                src={prod.image}
                alt={t(prod.nameKey)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-brand-900 sm:text-4xl">{t(prod.nameKey)}</h1>
              <p className="mt-4 text-lg leading-relaxed text-brand-600">{t(prod.descKey)}</p>

              {/* Price range */}
              <div className="mt-6 rounded-xl border border-brand-100 bg-white p-4">
                <p className="text-sm text-brand-500">{tDetail('price_range')}</p>
                <p className="mt-1 text-2xl font-bold text-brand-900">{prod.priceRange}</p>
                <p className="mt-1 text-xs text-brand-400">{tDetail('price_note')}</p>
              </div>

              {/* CTA buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact/"
                  className="rounded-lg bg-brand-500 px-8 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-600"
                >
                  {tDetail('get_quote')}
                </Link>
                <Link
                  href="/cabinet-editor/"
                  className="rounded-lg border-2 border-brand-200 px-8 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"
                >
                  {tDetail('customize_online')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title={tDetail('specifications')} />
              <div className="mt-6">
                <SpecTable
                  items={prod.specsKeys.map((s) => ({
                    label: t(s.labelKey),
                    value: t(s.valueKey),
                  }))}
                />
              </div>
            </div>
            <div>
              <SectionHeading title={tDetail('features')} />
              <div className="mt-6">
                <FeatureList features={cat.featureKeys.map((key) => t(key))} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {otherProducts.length > 0 && (
        <section className="border-t border-brand-100 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title={tDetail('related_products')} />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherProducts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/products/${cat.slug}/${related.slug}/`}
                  className="group overflow-hidden rounded-xl border border-brand-100 bg-white transition hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
                    <Image
                      src={related.image}
                      alt={t(related.nameKey)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-brand-900 transition group-hover:text-brand-600">
                      {t(related.nameKey)}
                    </h3>
                    <p className="mt-1 text-sm text-brand-500">{related.priceRange}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
