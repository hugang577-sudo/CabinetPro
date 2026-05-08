import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { MobileMenuButton } from '@/components/MobileMenuButton';
import { Link } from '@/libs/I18nNavigation';

export const SiteHeader = () => {
  const t = useTranslations('RootLayout');
  const tHeader = useTranslations('SiteHeader');

  const navLinks = (
    <>
      <Link href="/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('home_link')}
      </Link>
      <Link href="/products/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('products_link')}
      </Link>
      <Link href="/about/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('about_link')}
      </Link>
      <Link href="/cases/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('cases_link')}
      </Link>
      <Link href="/contact/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('contact_link')}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/95 backdrop-blur-sm">
      <nav
        className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label={tHeader('navigation_label')}
      >
        <Link href="/" className="text-xl font-bold text-brand-900">
          {tHeader('company_name')}
        </Link>

        <div className="hidden items-center gap-8 md:flex">{navLinks}</div>

        <div className="hidden items-center gap-4 md:flex">
          <LocaleSwitcher />
          <Link
            href="/contact/"
            className="rounded-md bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            {t('get_quote')}
          </Link>
        </div>

        <MobileMenuButton>
          <div className="flex flex-col gap-2">
            {navLinks}
            <div className="mt-3 flex items-center gap-3 border-t border-brand-100 pt-3">
              <LocaleSwitcher />
              <Link
                href="/contact/"
                className="rounded-md bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
              >
                {t('get_quote')}
              </Link>
            </div>
          </div>
        </MobileMenuButton>
      </nav>
    </header>
  );
};
