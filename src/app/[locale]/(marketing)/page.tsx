import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CategoryCard } from '@/components/CategoryCard';
import { CTABanner } from '@/components/CTABanner';
import { HeroSection } from '@/components/HeroSection';
import { SectionHeading } from '@/components/SectionHeading';
import { StatsBanner } from '@/components/StatsBanner';

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: HomePageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function HomePage(props: HomePageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'HomePage' });

  return (
    <>
      <HeroSection />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('categories_title')} subtitle={t('categories_subtitle')} />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <CategoryCard
              href="/products/wooden-windows/"
              title={t('wooden_windows_title')}
              description={t('wooden_windows_desc')}
            />
            <CategoryCard
              href="/products/wooden-cabinets/"
              title={t('wooden_cabinets_title')}
              description={t('wooden_cabinets_desc')}
            />
          </div>
        </div>
      </section>

      <StatsBanner />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('why_us_title')} subtitle={t('why_us_subtitle')} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: t('feature_craft'), desc: t('feature_craft_desc') },
              { title: t('feature_custom'), desc: t('feature_custom_desc') },
              { title: t('feature_material'), desc: t('feature_material_desc') },
              { title: t('feature_service'), desc: t('feature_service_desc') },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-brand-100 bg-brand-50 p-6"
              >
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-brand-500 text-white">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 10l3 3 7-7" />
                  </svg>
                </div>
                <h3 className="font-bold text-brand-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
