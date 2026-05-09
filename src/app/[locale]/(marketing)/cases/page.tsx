import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { CTABanner } from '@/components/CTABanner';
import { SectionHeading } from '@/components/SectionHeading';

type CasesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: CasesPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'CasesPage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function CasesPage(props: CasesPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'CasesPage' });

  const cases = [
    {
      titleKey: 'case_1_title',
      descKey: 'case_1_desc',
      image: '/assets/images/placeholders/case-1.svg',
    },
    {
      titleKey: 'case_2_title',
      descKey: 'case_2_desc',
      image: '/assets/images/placeholders/case-2.svg',
    },
    {
      titleKey: 'case_3_title',
      descKey: 'case_3_desc',
      image: '/assets/images/placeholders/case-3.svg',
    },
    {
      titleKey: 'case_4_title',
      descKey: 'case_4_desc',
      image: '/assets/images/placeholders/case-4.svg',
    },
    {
      titleKey: 'case_5_title',
      descKey: 'case_5_desc',
      image: '/assets/images/placeholders/case-5.svg',
    },
    {
      titleKey: 'case_6_title',
      descKey: 'case_6_desc',
      image: '/assets/images/placeholders/case-6.svg',
    },
  ] as const;

  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('title')} subtitle={t('subtitle')} />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {cases.map((caseItem) => (
              <div
                key={caseItem.titleKey}
                className="group overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3] bg-brand-50">
                  <Image
                    src={caseItem.image}
                    alt={t(caseItem.titleKey)}
                    fill
                    className="object-cover transition group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-brand-900">{t(caseItem.titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-600">
                    {t(caseItem.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
