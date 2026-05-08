'use client';

import { useTranslations } from 'next-intl';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import { CabinetConfigValidation } from '@/validations/CabinetConfigValidation';
import type { CabinetAction } from './CabinetEditorClient';

type MaterialControlsProps = {
  config: CabinetConfigInput;
  dispatch: React.ActionDispatch<[action: CabinetAction]>;
};

const materials = CabinetConfigValidation.shape.material.options;
const finishTypes = CabinetConfigValidation.shape.finishType.options;

export function MaterialControls(props: MaterialControlsProps) {
  const t = useTranslations('CabinetEditor');

  function handleMaterialChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = materials.find((m) => m === e.target.value);
    if (value) {
      props.dispatch({ type: 'SET_MATERIAL', payload: { material: value } });
    }
  }

  function handleFinishChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = finishTypes.find((f) => f === e.target.value);
    if (value) {
      props.dispatch({ type: 'SET_FINISH', payload: { finishType: value } });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <select
          value={props.config.material}
          onChange={handleMaterialChange}
          className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm text-gray-900"
        >
          {materials.map((m) => (
            <option key={m} value={m}>
              {t(`material_${m}`)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="flex items-center gap-2 text-xs text-gray-600">
          <span>{t('color')}</span>
          <input
            type="color"
            value={props.config.colorHex}
            onChange={(e) => {
              props.dispatch({ type: 'SET_COLOR', payload: { colorHex: e.target.value } });
            }}
            className="h-7 w-10 cursor-pointer rounded border border-gray-300"
          />
          <span className="font-mono text-xs">{props.config.colorHex}</span>
        </label>
      </div>

      <div>
        <select
          value={props.config.finishType}
          onChange={handleFinishChange}
          className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm text-gray-900"
        >
          {finishTypes.map((f) => (
            <option key={f} value={f}>
              {t(`finish_${f}`)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
