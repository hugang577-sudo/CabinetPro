'use client';

import { useTranslations } from 'next-intl';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetAction } from './CabinetEditorClient';

type ShelfControlsProps = {
  config: CabinetConfigInput;
  dispatch: React.ActionDispatch<[action: CabinetAction]>;
};

export function ShelfControls(props: ShelfControlsProps) {
  const t = useTranslations('CabinetEditor');

  function setShelfCount(count: number) {
    const clamped = Math.max(0, Math.min(10, count));
    const shelves = Array.from({ length: clamped }, (_, i) => (i + 1) / (clamped + 1));
    props.dispatch({ type: 'SET_SHELVES', payload: { shelves } });
  }

  function updateShelfPosition(index: number, position: number) {
    const newShelves = [...props.config.shelves];
    newShelves[index] = position;
    props.dispatch({ type: 'SET_SHELVES', payload: { shelves: newShelves } });
  }

  function distributeEvenly() {
    const count = props.config.shelves.length;
    const shelves = Array.from({ length: count }, (_, i) => (i + 1) / (count + 1));
    props.dispatch({ type: 'SET_SHELVES', payload: { shelves } });
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-xs text-gray-600">
        <span>{t('shelf_count')}</span>
        <input
          type="number"
          min={0}
          max={10}
          value={props.config.shelves.length}
          onChange={(e) => {
            setShelfCount(Number(e.target.value));
          }}
          className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm"
        />
        <button
          type="button"
          onClick={distributeEvenly}
          className="ml-auto rounded bg-gray-100 px-2 py-1 text-xs text-gray-700 hover:bg-gray-200"
        >
          {t('shelf_distribute')}
        </button>
      </label>

      {props.config.shelves.length > 0 && (
        <div className="flex flex-col gap-2">
          {props.config.shelves.map((pos, i) => (
            <label key={i} className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-4 text-center">{i + 1}</span>
              <input
                type="range"
                min={0.05}
                max={0.95}
                step={0.01}
                value={pos}
                onChange={(e) => {
                  updateShelfPosition(i, Number(e.target.value));
                }}
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded bg-gray-200 accent-amber-700"
              />
              <span className="w-10 font-mono">{Math.round(pos * 100)}%</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
