import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';

export const SiteFooter = () => {
  const t = useTranslations('SiteFooter');
  const tNav = useTranslations('RootLayout');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-100 bg-brand-900 text-brand-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">CabinetPro</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-300">
              {t('company_description')}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">{t('quick_links')}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-brand-300 hover:text-white">
                  {tNav('home_link')}
                </Link>
              </li>
              <li>
                <Link href="/products/" className="text-brand-300 hover:text-white">
                  {tNav('products_link')}
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-brand-300 hover:text-white">
                  {tNav('about_link')}
                </Link>
              </li>
              <li>
                <Link href="/cases/" className="text-brand-300 hover:text-white">
                  {tNav('cases_link')}
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-brand-300 hover:text-white">
                  {tNav('contact_link')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">{t('contact_us')}</h4>
            <ul className="mt-3 space-y-2 text-sm text-brand-300">
              <li>{t('address')}</li>
              <li>{t('phone')}</li>
              <li>{t('email')}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-800 pt-6 text-center text-sm text-brand-400">
          {t('copyright', { year })} {t('all_rights_reserved')}
        </div>
      </div>
    </footer>
  );
};
