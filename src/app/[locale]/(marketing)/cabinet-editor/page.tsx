import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';
import { CabinetEditorClient } from './_components/CabinetEditorClient';

type CabinetEditorPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: CabinetEditorPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'CabinetEditor' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function CabinetEditorPage(props: CabinetEditorPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Suspense
        fallback={
          <div className="flex h-[60vh] items-center justify-center">
            <div className="size-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500" />
          </div>
        }
      >
        <CabinetEditorClient />
      </Suspense>
    </div>
  );
}
