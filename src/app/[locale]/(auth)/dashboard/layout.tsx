import { SignOutButton } from '@clerk/nextjs';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { Link } from '@/libs/I18nNavigation';

export default async function DashboardLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'DashboardLayout',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
        <nav>
          <ul className="flex gap-6 text-sm">
            <li>
              <Link href="/dashboard/" className="text-brand-700 hover:text-brand-900">
                {t('dashboard_link')}
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/cabinet-editor/"
                className="text-brand-700 hover:text-brand-900"
              >
                {t('cabinet_editor_link')}
              </Link>
            </li>
            <li>
              <Link href="/dashboard/user-profile/" className="text-brand-700 hover:text-brand-900">
                {t('user_profile_link')}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <SignOutButton>
            <button className="text-sm text-brand-700 hover:text-brand-900" type="button">
              {t('sign_out')}
            </button>
          </SignOutButton>
          <LocaleSwitcher />
        </div>
      </header>
      <main>{props.children}</main>
    </div>
  );
}
