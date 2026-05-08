'use client';

import { useTranslations } from 'next-intl';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetAction } from './CabinetEditorClient';

type DoorStyleControlsProps = {
  config: CabinetConfigInput;
  dispatch: React.ActionDispatch<[action: CabinetAction]>;
};

const doorStyles = ['glass_door', 'solid_door', 'open_shelf', 'half_glass'] as const;

export function DoorStyleControls(props: DoorStyleControlsProps) {
  const t = useTranslations('CabinetEditor');

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        {doorStyles.map((style) => (
          <button
            key={style}
            type="button"
            onClick={() => {
              props.dispatch({ type: 'SET_DOOR_STYLE', payload: { doorStyle: style } });
            }}
            className={`rounded border px-2 py-1.5 text-xs transition-colors ${
              props.config.doorStyle === style
                ? 'border-amber-700 bg-amber-50 text-amber-800'
                : 'border-gray-300 text-gray-700 hover:border-gray-400'
            }`}
          >
            {t(`door_${style}`)}
          </button>
        ))}
      </div>

      {props.config.doorStyle !== 'open_shelf' && (
        <label className="flex items-center gap-2 text-xs text-gray-600">
          <span>{t('door_count')}</span>
          <input
            type="number"
            min={1}
            max={4}
            value={props.config.doorCount}
            onChange={(e) => {
              props.dispatch({
                type: 'SET_DOOR_COUNT',
                payload: { doorCount: Number(e.target.value) },
              });
            }}
            className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm"
          />
        </label>
      )}
    </div>
  );
}
