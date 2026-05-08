import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/ContactForm';
import { SectionHeading } from '@/components/SectionHeading';

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: ContactPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'ContactPage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function ContactPage(props: ContactPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ContactPage' });
  const tFooter = await getTranslations({ locale, namespace: 'SiteFooter' });

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xl font-bold text-brand-900">{t('form_title')}</h3>
            <ContactForm />
          </div>

          <div>
            <h3 className="mb-6 text-xl font-bold text-brand-900">{t('info_title')}</h3>
            <div className="space-y-6 rounded-lg border border-brand-100 bg-brand-50 p-6">
              <div>
                <p className="text-sm font-semibold text-brand-800">{t('info_address_label')}</p>
                <p className="mt-1 text-sm text-brand-600">{tFooter('address')}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-800">{t('info_phone_label')}</p>
                <p className="mt-1 text-sm text-brand-600">{tFooter('phone')}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-800">{t('info_email_label')}</p>
                <p className="mt-1 text-sm text-brand-600">{tFooter('email')}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-800">{t('info_hours_label')}</p>
                <p className="mt-1 text-sm text-brand-600">{t('info_hours_value')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
