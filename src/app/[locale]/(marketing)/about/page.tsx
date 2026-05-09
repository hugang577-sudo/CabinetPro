import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { SectionHeading } from '@/components/SectionHeading';

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: AboutPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'AboutPage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function AboutPage(props: AboutPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AboutPage' });

  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('title')} subtitle={t('subtitle')} />

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-brand-900">{t('story_title')}</h3>
              <p className="mt-4 leading-relaxed text-brand-700">{t('story_content')}</p>
            </div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-brand-50">
              <Image
                src="/assets/images/placeholders/about-factory.svg"
                alt="Workshop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-brand-900">{t('capability_title')}</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              t('capability_factory'),
              t('capability_team'),
              t('capability_equipment'),
              t('capability_annual'),
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-brand-100 bg-white p-6 text-center"
              >
                <p className="font-semibold text-brand-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-brand-900">{t('cert_title')}</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[t('cert_iso'), t('cert_env'), t('cert_fsc'), t('cert_ce')].map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3 rounded-lg border border-brand-100 p-4"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="shrink-0 text-accent-500"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 10l3 3 7-7" />
                </svg>
                <span className="text-sm font-medium text-brand-800">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
