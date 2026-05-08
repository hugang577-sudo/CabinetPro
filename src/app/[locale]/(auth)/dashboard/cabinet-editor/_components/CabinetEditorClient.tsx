'use client';

import { useTranslations } from 'next-intl';
import { useReducer, useRef } from 'react';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetViewportHandle } from './CabinetViewport';
import { CabinetViewport } from './CabinetViewport';
import { ControlPanel } from './ControlPanel';
import { SaveLoadBar } from './SaveLoadBar';

type CabinetState = CabinetConfigInput & { id?: number };

export type CabinetAction =
  | { type: 'SET_DIMENSIONS'; payload: Partial<Pick<CabinetState, 'width' | 'height' | 'depth'>> }
  | { type: 'SET_MATERIAL'; payload: Pick<CabinetState, 'material'> }
  | { type: 'SET_COLOR'; payload: Pick<CabinetState, 'colorHex'> }
  | { type: 'SET_FINISH'; payload: Pick<CabinetState, 'finishType'> }
  | { type: 'SET_DOOR_STYLE'; payload: Pick<CabinetState, 'doorStyle'> }
  | { type: 'SET_DOOR_COUNT'; payload: Pick<CabinetState, 'doorCount'> }
  | { type: 'SET_SHELVES'; payload: Pick<CabinetState, 'shelves'> }
  | { type: 'SET_PANEL_THICKNESS'; payload: Pick<CabinetState, 'panelThickness'> }
  | { type: 'SET_NAME'; payload: Pick<CabinetState, 'name'> }
  | { type: 'LOAD_CONFIG'; payload: CabinetState };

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

  function handleLoad(loaded: CabinetConfigInput & { id: number }) {
    dispatch({ type: 'LOAD_CONFIG', payload: loaded });
  }

  function handleSaved(id: number) {
    dispatch({ type: 'LOAD_CONFIG', payload: { ...config, id } });
  }

  function handleNameChange(name: string) {
    dispatch({ type: 'SET_NAME', payload: { name } });
  }

  function handleScreenshot(): string | null {
    return viewportRef.current?.captureScreenshot() ?? null;
  }

  return (
    <div className="flex h-[calc(100vh-120px)] flex-col gap-4 lg:flex-row">
      <div className="min-h-[400px] flex-1 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        <CabinetViewport ref={viewportRef} config={config} />
      </div>
      <div className="w-full shrink-0 overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 lg:w-80">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">{t('page_title')}</h2>
        <SaveLoadBar
          config={config}
          onLoad={handleLoad}
          onSaved={handleSaved}
          onNameChange={handleNameChange}
          onScreenshot={handleScreenshot}
        />
        <hr className="my-4 border-gray-200" />
        <ControlPanel config={config} dispatch={dispatch} />
      </div>
    </div>
  );
}
