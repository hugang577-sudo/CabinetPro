import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { MobileMenuButton } from '@/components/MobileMenuButton';
import { ToolsDropdown } from '@/components/ToolsDropdown';
import { Link } from '@/libs/I18nNavigation';

const PINDUODUO_STORE_URL =
  'https://mobile.yangkeduo.com/mall_page.html?mall_id=cabinetpro_official';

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
      <ToolsDropdown />
      <Link href="/cases/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('cases_link')}
      </Link>
      <Link href="/blog/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('blog_link')}
      </Link>
      <Link href="/about/" className="block py-2 text-brand-800 hover:text-brand-500 md:py-0">
        {t('about_link')}
      </Link>
    </>
  );

  const mobileNavLinks = (
    <>
      <Link href="/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('home_link')}
      </Link>
      <Link href="/products/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('products_link')}
      </Link>
      <Link href="/cabinet-editor/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('editor_link')}
      </Link>
      <Link href="/quote-calculator/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('quote_link')}
      </Link>
      <Link href="/material-compare/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('compare_link')}
      </Link>
      <Link href="/cases/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('cases_link')}
      </Link>
      <Link href="/blog/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('blog_link')}
      </Link>
      <Link href="/about/" className="block py-2 text-brand-800 hover:text-brand-500">
        {t('about_link')}
      </Link>
    </>
  );

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-center text-sm text-white">
        <span>{tHeader('announcement')}</span>
        <a
          href={PINDUODUO_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 inline-flex items-center gap-1 font-semibold underline underline-offset-2 transition hover:text-yellow-200"
        >
          {tHeader('announcement_cta')}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 7h10M8 3l4 4-4 4" />
          </svg>
        </a>
      </div>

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
              {mobileNavLinks}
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
    </>
  );
};
