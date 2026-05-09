import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { CTABanner } from '@/components/CTABanner';
import { SectionHeading } from '@/components/SectionHeading';
import { Link } from '@/libs/I18nNavigation';
import { caseProjects } from '@/utils/cases';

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

  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('title')} subtitle={t('subtitle')} />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {caseProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/cases/${project.slug}/`}
                className="group overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
                  <Image
                    src={project.coverImage}
                    alt={t(project.titleKey)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-brand-900 transition group-hover:text-brand-600">
                    {t(project.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-600">
                    {t(project.descKey)}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-500">
                    View details
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M2 6h8M7 3l3 3-3 3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
