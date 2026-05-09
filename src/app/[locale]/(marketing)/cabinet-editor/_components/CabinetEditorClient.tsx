'use client';

import { useTranslations } from 'next-intl';
import { useReducer, useRef, useState } from 'react';
import type { CabinetAction } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/CabinetEditorClient';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetViewportHandle } from './CabinetViewport';
import { CabinetViewport } from './CabinetViewport';
import { ControlPanel } from './ControlPanel';

type CabinetState = CabinetConfigInput;

const defaultConfig: CabinetState = {
  name: '未命名橱柜',
  width: 800,
  height: 2000,
  depth: 400,
  material: 'solid_oak',
  colorHex: '#8B4513',
  finishType: 'matte',
  doorStyle: 'glass_door',
  doorCount: 2,
  shelves: [0.25, 0.5, 0.75],
  panelThickness: 18,
};

function cabinetReducer(state: CabinetState, action: CabinetAction): CabinetState {
  switch (action.type) {
    case 'SET_DIMENSIONS': {
      return { ...state, ...action.payload };
    }
    case 'SET_MATERIAL': {
      return { ...state, ...action.payload };
    }
    case 'SET_COLOR': {
      return { ...state, ...action.payload };
    }
    case 'SET_FINISH': {
      return { ...state, ...action.payload };
    }
    case 'SET_DOOR_STYLE': {
      return { ...state, ...action.payload };
    }
    case 'SET_DOOR_COUNT': {
      return { ...state, ...action.payload };
    }
    case 'SET_SHELVES': {
      return { ...state, ...action.payload };
    }
    case 'SET_PANEL_THICKNESS': {
      return { ...state, ...action.payload };
    }
    case 'SET_NAME': {
      return { ...state, ...action.payload };
    }
    case 'LOAD_CONFIG': {
      return action.payload;
    }
    default: {
      return state;
    }
  }
}

function encodeConfig(config: CabinetState): string {
  return btoa(JSON.stringify(config));
}

function decodeConfig(encoded: string): CabinetState | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    const parsed = JSON.parse(atob(encoded)) as Record<string, unknown>;
    if (typeof parsed.width === 'number' && typeof parsed.height === 'number') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      return parsed as unknown as CabinetState;
    }
    return null;
  } catch {
    return null;
  }
}

function PriceEstimate(props: {
  config: CabinetState;
  t: ReturnType<typeof useTranslations<'CabinetEditor'>>;
}) {
  const { config, t } = props;
  const MATERIAL_PRICES: Record<string, number> = {
    solid_oak: 1800,
    solid_walnut: 2400,
    solid_cherry: 2200,
    solid_maple: 2000,
    plywood_birch: 800,
    plywood_oak: 1000,
    mdf: 500,
  };

  const volume = (config.width / 1000) * (config.height / 1000) * (config.depth / 1000);
  const materialCost = (MATERIAL_PRICES[config.material] ?? 500) * volume * 2.5;
  const totalEstimate = Math.round(materialCost * 1.6 + 350);

  return (
    <div className="mb-4 rounded-lg bg-amber-50 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-amber-800">{t('price_estimate')}</span>
        <span className="text-lg font-bold text-amber-900">¥{totalEstimate.toLocaleString()}</span>
      </div>
      <p className="mt-1 text-[10px] text-amber-600">{t('price_disclaimer')}</p>
    </div>
  );
}

export function CabinetEditorClient() {
  const t = useTranslations('CabinetEditor');
  const [shareMessage, setShareMessage] = useState('');

  const initialConfig = (() => {
    if (typeof window === 'undefined') {
      return defaultConfig;
    }
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('config');
    if (encoded) {
      const decoded = decodeConfig(encoded);
      if (decoded) {
        return decoded;
      }
    }
    return defaultConfig;
  })();

  const [config, dispatch] = useReducer(cabinetReducer, initialConfig);
  const viewportRef = useRef<CabinetViewportHandle>(null);

  function handleExportScreenshot() {
    const dataUrl = viewportRef.current?.captureScreenshot();
    if (!dataUrl) {
      return;
    }
    const link = document.createElement('a');
    link.download = `${config.name || 'cabinet'}.png`;
    link.href = dataUrl;
    link.click();
  }

  function handleShare() {
    const encoded = encodeConfig(config);
    const shareUrl = `${window.location.origin}${window.location.pathname}?config=${encoded}`;
    void navigator.clipboard.writeText(shareUrl);
    setShareMessage(t('share_link_copied'));
    setTimeout(() => {
      setShareMessage('');
    }, 3000);
  }

  return (
    <div className="flex h-[calc(100vh-200px)] flex-col gap-4 lg:flex-row">
      <div className="min-h-[400px] flex-1 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        <CabinetViewport ref={viewportRef} config={config} />
      </div>
      <div className="w-full shrink-0 overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 lg:w-80">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t('page_title')}</h2>

        {/* Action buttons */}
        <div className="mb-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExportScreenshot}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            {t('export_screenshot')}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="rounded border border-brand-300 bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-100"
          >
            {t('share')}
          </button>
        </div>

        {shareMessage && (
          <div className="mb-4 rounded-md bg-green-50 px-3 py-2 text-xs text-green-700">
            {shareMessage}
          </div>
        )}

        {/* Price estimate */}
        <PriceEstimate config={config} t={t} />

        <ControlPanel config={config} dispatch={dispatch} />
      </div>
    </div>
  );
}
