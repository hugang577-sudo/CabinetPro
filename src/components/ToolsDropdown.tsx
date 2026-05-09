'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/libs/I18nNavigation';

export const ToolsDropdown = () => {
  const t = useTranslations('RootLayout');
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative hidden md:block"
      onMouseEnter={() => {
        setOpen(true);
      }}
      onMouseLeave={() => {
        setOpen(false);
      }}
    >
      <button
        type="button"
        className="inline-flex items-center gap-1 text-brand-800 hover:text-brand-500"
      >
        {t('tools_link')}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 5l3 3 3-3" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-50 w-48 pt-2">
          <div className="rounded-lg border border-brand-100 bg-white py-2 shadow-lg">
            <Link
              href="/cabinet-editor/"
              className="block px-4 py-2 text-sm text-brand-800 hover:bg-brand-50 hover:text-brand-500"
            >
              {t('editor_link')}
            </Link>
            <Link
              href="/quote-calculator/"
              className="block px-4 py-2 text-sm text-brand-800 hover:bg-brand-50 hover:text-brand-500"
            >
              {t('quote_link')}
            </Link>
            <Link
              href="/material-compare/"
              className="block px-4 py-2 text-sm text-brand-800 hover:bg-brand-50 hover:text-brand-500"
            >
              {t('compare_link')}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
