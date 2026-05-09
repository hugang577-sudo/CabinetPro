'use client';

import { useTranslations } from 'next-intl';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetAction } from './CabinetEditorClient';

type DimensionControlsProps = {
  config: CabinetConfigInput;
  dispatch: React.ActionDispatch<[action: CabinetAction]>;
};

function SliderField(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <label aria-label={props.label} className="flex flex-col gap-1">
      <span className="flex justify-between text-xs text-gray-600">
        <span>{props.label}</span>
        <span className="font-mono">
          {props.value}
          {props.unit}
        </span>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => {
          props.onChange(Number(e.target.value));
        }}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-amber-700"
      />
    </label>
  );
}

export function DimensionControls(props: DimensionControlsProps) {
  const t = useTranslations('CabinetEditor');

  function handleChange(key: 'width' | 'height' | 'depth', value: number) {
    props.dispatch({ type: 'SET_DIMENSIONS', payload: { [key]: value } });
  }

  return (
    <div className="flex flex-col gap-3">
      <SliderField
        label={t('width')}
        value={props.config.width}
        min={300}
        max={3000}
        step={10}
        unit="mm"
        onChange={(v) => {
          handleChange('width', v);
        }}
      />
      <SliderField
        label={t('height')}
        value={props.config.height}
        min={500}
        max={3000}
        step={10}
        unit="mm"
        onChange={(v) => {
          handleChange('height', v);
        }}
      />
      <SliderField
        label={t('depth')}
        value={props.config.depth}
        min={200}
        max={1000}
        step={10}
        unit="mm"
        onChange={(v) => {
          handleChange('depth', v);
        }}
      />
      <SliderField
        label={t('panel_thickness')}
        value={props.config.panelThickness}
        min={12}
        max={30}
        step={1}
        unit="mm"
        onChange={(v) => {
          props.dispatch({ type: 'SET_PANEL_THICKNESS', payload: { panelThickness: v } });
        }}
      />
    </div>
  );
}
