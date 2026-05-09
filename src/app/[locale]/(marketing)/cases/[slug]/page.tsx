import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CTABanner } from '@/components/CTABanner';
import { Link } from '@/libs/I18nNavigation';
import { caseProjects } from '@/utils/cases';
import { CaseGallery } from './_components/CaseGallery';

type CaseDetailPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return caseProjects.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: CaseDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await props.params;
  const project = caseProjects.find((c) => c.slug === slug);
  if (!project) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'CasesPage' });
  return {
    title: t(project.titleKey),
    description: t(project.descKey),
  };
}

const materialLabels: Record<string, { en: string; zh: string }> = {
  solid_oak: { en: 'Solid Oak', zh: '实木橡木' },
  solid_walnut: { en: 'Solid Walnut', zh: '实木胡桃木' },
  solid_cherry: { en: 'Solid Cherry', zh: '实木樱桃木' },
  solid_maple: { en: 'Solid Maple', zh: '实木枫木' },
  plywood_oak: { en: 'Oak Plywood', zh: '橡木胶合板' },
  plywood_birch: { en: 'Birch Plywood', zh: '桦木胶合板' },
  mdf: { en: 'MDF', zh: '中密度纤维板' },
};

export default async function CaseDetailPage(props: CaseDetailPageProps) {
  const { locale, slug } = await props.params;
  setRequestLocale(locale);

  const project = caseProjects.find((c) => c.slug === slug);
  if (!project) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'CasesPage' });
  const tDetail = await getTranslations({ locale, namespace: 'CaseDetail' });

  const localeKey = locale === 'zh' ? 'zh' : 'en';
  const materialLabel = materialLabels[project.material]?.[localeKey] ?? project.material;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={project.coverImage}
          alt={t(project.titleKey)}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <Link
            href="/cases/"
            className="mb-4 inline-flex items-center gap-1 text-sm text-white/70 transition hover:text-white"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10 4l-4 4 4 4" />
            </svg>
            {tDetail('back_to_cases')}
          </Link>
          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {t(project.titleKey)}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">{t(project.descKey)}</p>
        </div>
      </section>

      {/* Project details */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:grid-cols-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-900">{project.duration}</p>
              <p className="mt-1 text-xs text-brand-500">{tDetail('days')}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-900">{project.area}m²</p>
              <p className="mt-1 text-xs text-brand-500">{tDetail('area')}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-900">{materialLabel}</p>
              <p className="mt-1 text-xs text-brand-500">{tDetail('material')}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-900">{t(project.clientKey)}</p>
              <p className="mt-1 text-xs text-brand-500">{tDetail('client')}</p>
            </div>
          </div>

          {/* Gallery */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-brand-900">{tDetail('gallery')}</h2>
            <CaseGallery images={project.gallery} alt={t(project.titleKey)} />
          </div>

          {/* Testimonial */}
          <div className="mt-12 rounded-2xl bg-brand-50 p-8">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="currentColor"
              className="text-brand-200"
            >
              <path d="M8.5 21c-1.7-1.3-2.8-3.3-2.8-5.9 0-4.4 3.2-8.2 7.7-9.8l1 1.9c-4.1 1.8-4.9 4.4-5.1 6.2.4-.2 1-.3 1.5-.3 2.2 0 3.8 1.7 3.8 3.8 0 2.2-1.7 3.9-3.9 3.9-1.7 0-3.1-1-2.2.2zM21.2 21c-1.7-1.3-2.8-3.3-2.8-5.9 0-4.4 3.2-8.2 7.7-9.8l1 1.9c-4.1 1.8-4.9 4.4-5.1 6.2.4-.2 1-.3 1.5-.3 2.2 0 3.8 1.7 3.8 3.8 0 2.2-1.7 3.9-3.9 3.9-1.7 0-3.1-1-2.2.2z" />
            </svg>
            <p className="mt-4 text-lg leading-relaxed text-brand-700 italic">
              &ldquo;{t(project.testimonialKey)}&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-900">
              — {t(project.testimonialAuthorKey)}
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
