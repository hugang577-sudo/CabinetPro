import { enUS, zhCN } from '@clerk/localizations';
import type { LocalizationResource } from '@clerk/shared/types';
import type { LocalePrefixMode } from 'next-intl/routing';

const localePrefix: LocalePrefixMode = 'as-needed';

export const AppConfig = {
  name: 'CabinetPro',
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    localePrefix,
  },
};

const supportedLocales: Record<string, LocalizationResource> = {
  zh: zhCN,
  en: enUS,
};

export const ClerkLocalizations = {
  defaultLocale: zhCN,
  supportedLocales,
};
