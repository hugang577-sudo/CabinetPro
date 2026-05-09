import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';

const PINDUODUO_STORE_URL =
  'https://mobile.yangkeduo.com/mall_page.html?mall_id=cabinetpro_official';
const XIAOHONGSHU_URL = 'https://www.xiaohongshu.com/user/profile/cabinetpro_official';

export const SiteFooter = () => {
  const t = useTranslations('SiteFooter');
  const tNav = useTranslations('RootLayout');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-100 bg-brand-900 text-brand-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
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
            <h4 className="font-semibold text-white">{t('shop_title')}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={PINDUODUO_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-300 hover:text-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="shrink-0"
                  >
                    <rect width="16" height="16" rx="3" fill="#e02e24" opacity="0.8" />
                    <text
                      x="8"
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill="white"
                      fontWeight="bold"
                    >
                      拼
                    </text>
                  </svg>
                  {t('shop_pinduoduo')}
                </a>
              </li>
              <li>
                <a
                  href={XIAOHONGSHU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-300 hover:text-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="shrink-0"
                  >
                    <rect width="16" height="16" rx="3" fill="#fe2c55" opacity="0.8" />
                    <text
                      x="8"
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill="white"
                      fontWeight="bold"
                    >
                      红
                    </text>
                  </svg>
                  {t('shop_xiaohongshu')}
                </a>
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
