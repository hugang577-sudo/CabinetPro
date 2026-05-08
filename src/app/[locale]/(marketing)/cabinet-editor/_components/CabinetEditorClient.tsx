'use client';

import { useTranslations } from 'next-intl';
import { useReducer, useRef } from 'react';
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

export function CabinetEditorClient() {
  const t = useTranslations('CabinetEditor');
  const [config, dispatch] = useReducer(cabinetReducer, defaultConfig);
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

  return (
    <div className="flex h-[calc(100vh-200px)] flex-col gap-4 lg:flex-row">
      <div className="min-h-[400px] flex-1 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        <CabinetViewport ref={viewportRef} config={config} />
      </div>
      <div className="w-full shrink-0 overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 lg:w-80">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t('page_title')}</h2>
        <button
          type="button"
          onClick={handleExportScreenshot}
          className="mb-4 w-full rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          {t('export_screenshot')}
        </button>
        <ControlPanel config={config} dispatch={dispatch} />
      </div>
    </div>
  );
}
