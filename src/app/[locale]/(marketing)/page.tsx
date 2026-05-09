import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CaseShowcase } from '@/components/CaseShowcase';
import { CategoryCard } from '@/components/CategoryCard';
import { CTABanner } from '@/components/CTABanner';
import { EditorPreview } from '@/components/EditorPreview';
import { FAQSection } from '@/components/FAQSection';
import { HeroSection } from '@/components/HeroSection';
import { PartnersSection } from '@/components/PartnersSection';
import { SectionHeading } from '@/components/SectionHeading';
import { StatsBanner } from '@/components/StatsBanner';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { WhyUsSection } from '@/components/WhyUsSection';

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
  const tCases = await getTranslations({ locale, namespace: 'CasesPage' });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'CabinetPro',
            description: 'Professional wooden display cabinet manufacturer',
            url: 'https://cabinetpro.vercel.app',
            logo: 'https://cabinetpro.vercel.app/favicon-32x32.png',
            foundingDate: '2010',
            numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50 },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Guangzhou',
              addressRegion: 'Guangdong',
              addressCountry: 'CN',
            },
            sameAs: [],
          }),
        }}
      />
      <HeroSection />

      <StatsBanner />

      <CaseShowcase
        title={t('cases_title')}
        subtitle={t('cases_subtitle')}
        viewAllLabel={t('cases_view_all')}
        caseTitles={[
          tCases('case_1_title'),
          tCases('case_2_title'),
          tCases('case_3_title'),
          tCases('case_4_title'),
        ]}
      />

      {/* Product categories */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('categories_title')} subtitle={t('categories_subtitle')} />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <CategoryCard
              href="/products/wooden-windows/"
              title={t('wooden_windows_title')}
              description={t('wooden_windows_desc')}
              image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
            />
            <CategoryCard
              href="/products/wooden-cabinets/"
              title={t('wooden_cabinets_title')}
              description={t('wooden_cabinets_desc')}
              image="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
            />
          </div>
        </div>
      </section>

      <WhyUsSection />

      <EditorPreview
        title={t('editor_title')}
        subtitle={t('editor_subtitle')}
        features={[t('editor_feature_1'), t('editor_feature_2'), t('editor_feature_3')]}
        cta={t('editor_cta')}
      />

      <TestimonialsSection />

      <PartnersSection />

      <FAQSection />

      <CTABanner />
    </>
  );
}
