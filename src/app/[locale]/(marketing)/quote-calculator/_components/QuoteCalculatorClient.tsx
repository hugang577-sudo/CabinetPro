'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/libs/I18nNavigation';

const PINDUODUO_STORE_URL =
  'https://mobile.yangkeduo.com/mall_page.html?mall_id=cabinetpro_official';

const MATERIAL_PRICES: Record<string, number> = {
  solid_oak: 1800,
  solid_walnut: 2400,
  solid_cherry: 2200,
  solid_maple: 2000,
  plywood_birch: 800,
  plywood_oak: 1000,
  mdf: 500,
};

const GLASS_PRICES: Record<string, number> = {
  none: 0,
  tempered: 300,
  laminated: 500,
  low_iron: 800,
};

const LED_PRICES: Record<string, number> = {
  none: 0,
  strip: 200,
  spotlight: 400,
  both: 550,
};

const LOCK_PRICES: Record<string, number> = {
  none: 0,
  basic: 80,
  electronic: 350,
};

type QuoteConfig = {
  width: number;
  height: number;
  depth: number;
  material: string;
  glass: string;
  led: string;
  lock: string;
  quantity: number;
};

function calculatePrice(config: QuoteConfig) {
  const volume = (config.width / 1000) * (config.height / 1000) * (config.depth / 1000);
  const materialCost = (MATERIAL_PRICES[config.material] ?? 500) * volume * 2.5;
  const processCost = materialCost * 0.6;
  const hardwareCost = 150 + (LOCK_PRICES[config.lock] ?? 0);
  const glassCost = GLASS_PRICES[config.glass] ?? 0;
  const ledCost = LED_PRICES[config.led] ?? 0;
  const unitPrice = Math.round(materialCost + processCost + hardwareCost + glassCost + ledCost);
  return {
    materialCost: Math.round(materialCost),
    processCost: Math.round(processCost),
    hardwareCost,
    glassCost,
    ledCost,
    unitPrice,
    totalPrice: unitPrice * config.quantity,
  };
}

function RangeInput(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-brand-900">{props.label}</span>
        <span className="text-sm font-semibold text-brand-500">{props.value}</span>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        aria-label={props.label}
        onChange={(e) => {
          props.onChange(Number(e.target.value));
        }}
        className="mt-2 w-full accent-brand-500"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{props.min}</span>
        <span>{props.max}</span>
      </div>
    </div>
  );
}

function MaterialOption(props: {
  value: string;
  selected: boolean;
  price: number;
  onSelect: () => void;
}) {
  const labels: Record<string, string> = {
    solid_oak: '实木橡木',
    solid_walnut: '实木胡桃木',
    solid_cherry: '实木樱桃木',
    solid_maple: '实木枫木',
    plywood_birch: '桦木胶合板',
    plywood_oak: '橡木胶合板',
    mdf: '中密度纤维板',
  };

  return (
    <button
      type="button"
      onClick={props.onSelect}
      className={`rounded-lg border-2 p-3 text-left text-sm transition ${
        props.selected ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-200'
      }`}
    >
      <div className="font-medium text-brand-900">{labels[props.value] ?? props.value}</div>
      <div className="mt-1 text-xs text-brand-500">¥{props.price}/m³</div>
    </button>
  );
}

function SelectGroup(props: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-brand-900">{props.label}</span>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {props.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              props.onChange(opt.value);
            }}
            className={`rounded-lg border-2 px-3 py-2 text-sm transition ${
              props.value === opt.value
                ? 'border-brand-500 bg-brand-50 font-medium text-brand-900'
                : 'border-gray-200 text-gray-600 hover:border-brand-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function PriceRow(props: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-brand-600">{props.label}</span>
      <span className="font-medium text-brand-900">¥{props.value.toLocaleString()}</span>
    </div>
  );
}

function getStepStyle(i: number, currentStep: number): string {
  if (i === currentStep) {
    return 'bg-brand-500 text-white';
  }
  if (i < currentStep) {
    return 'bg-brand-200 text-brand-700';
  }
  return 'bg-gray-100 text-gray-400';
}

export function QuoteCalculatorClient() {
  const t = useTranslations('QuoteCalculator');
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<QuoteConfig>({
    width: 800,
    height: 2000,
    depth: 400,
    material: 'solid_oak',
    glass: 'tempered',
    led: 'strip',
    lock: 'basic',
    quantity: 1,
  });

  const steps = [t('step_size'), t('step_material'), t('step_accessories'), t('step_result')];
  const price = calculatePrice(config);

  return (
    <div>
      {/* Step indicators */}
      <div className="mb-10 flex items-center justify-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStep(i);
              }}
              className={`flex size-8 items-center justify-center rounded-full text-sm font-medium transition ${getStepStyle(
                i,
                step,
              )}`}
            >
              {i + 1}
            </button>
            <span
              className={`hidden text-sm sm:inline ${i === step ? 'font-medium text-brand-900' : 'text-gray-500'}`}
            >
              {label}
            </span>
            {i < steps.length - 1 && <div className="mx-2 h-px w-8 bg-gray-200" />}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="rounded-xl border border-brand-100 bg-white p-8">
        {step === 0 && (
          <div className="space-y-6">
            <RangeInput
              label={t('width')}
              value={config.width}
              min={300}
              max={3000}
              step={50}
              onChange={(v) => {
                setConfig((c) => ({ ...c, width: v }));
              }}
            />
            <RangeInput
              label={t('height')}
              value={config.height}
              min={500}
              max={3000}
              step={50}
              onChange={(v) => {
                setConfig((c) => ({ ...c, height: v }));
              }}
            />
            <RangeInput
              label={t('depth')}
              value={config.depth}
              min={200}
              max={1000}
              step={50}
              onChange={(v) => {
                setConfig((c) => ({ ...c, depth: v }));
              }}
            />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm font-medium text-brand-900">{t('material')}</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Object.keys(MATERIAL_PRICES).map((mat) => (
                  <MaterialOption
                    key={mat}
                    value={mat}
                    selected={config.material === mat}
                    price={MATERIAL_PRICES[mat] ?? 0}
                    onSelect={() => {
                      setConfig((c) => ({ ...c, material: mat }));
                    }}
                  />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <SelectGroup
              label={t('glass_type')}
              value={config.glass}
              options={[
                { value: 'none', label: t('glass_none') },
                { value: 'tempered', label: t('glass_tempered') },
                { value: 'laminated', label: t('glass_laminated') },
                { value: 'low_iron', label: t('glass_low_iron') },
              ]}
              onChange={(v) => {
                setConfig((c) => ({ ...c, glass: v }));
              }}
            />
            <SelectGroup
              label={t('led_lighting')}
              value={config.led}
              options={[
                { value: 'none', label: t('led_none') },
                { value: 'strip', label: t('led_strip') },
                { value: 'spotlight', label: t('led_spotlight') },
                { value: 'both', label: t('led_both') },
              ]}
              onChange={(v) => {
                setConfig((c) => ({ ...c, led: v }));
              }}
            />
            <SelectGroup
              label={t('lock_type')}
              value={config.lock}
              options={[
                { value: 'none', label: t('lock_none') },
                { value: 'basic', label: t('lock_basic') },
                { value: 'electronic', label: t('lock_electronic') },
              ]}
              onChange={(v) => {
                setConfig((c) => ({ ...c, lock: v }));
              }}
            />
            <RangeInput
              label={t('quantity')}
              value={config.quantity}
              min={1}
              max={100}
              step={1}
              onChange={(v) => {
                setConfig((c) => ({ ...c, quantity: v }));
              }}
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="mb-6 text-center">
              <p className="text-sm text-brand-600">{t('total_price')}</p>
              <p className="mt-1 text-4xl font-bold text-brand-900">
                ¥{price.totalPrice.toLocaleString()}
              </p>
              {config.quantity > 1 && (
                <p className="mt-1 text-sm text-brand-500">
                  {t('unit_price')}：¥{price.unitPrice.toLocaleString()} × {config.quantity}
                </p>
              )}
            </div>

            <div className="mb-6 rounded-lg bg-brand-50 p-4">
              <h4 className="mb-3 text-sm font-semibold text-brand-900">{t('breakdown')}</h4>
              <div className="space-y-2 text-sm">
                <PriceRow label={t('material')} value={price.materialCost} />
                <PriceRow label={t('step_accessories')} value={price.processCost} />
                <PriceRow label={t('lock_type')} value={price.hardwareCost} />
                <PriceRow label={t('glass_type')} value={price.glassCost} />
                <PriceRow label={t('led_lighting')} value={price.ledCost} />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact/"
                className="flex-1 rounded-md bg-brand-500 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                {t('contact_for_quote')}
              </Link>
              <a
                href={PINDUODUO_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-md border-2 border-red-500 px-6 py-3 text-center text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                {t('go_pinduoduo')}
              </a>
            </div>

            <p className="mt-4 text-center text-xs text-gray-400">
              * 实际价格以最终报价为准，此为参考估算
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={() => {
            setStep((s) => Math.max(0, s - 1));
          }}
          className={`rounded-md px-6 py-2 text-sm font-medium transition ${step === 0 ? 'invisible' : 'border border-brand-200 text-brand-700 hover:bg-brand-50'}`}
        >
          {t('prev_step')}
        </button>
        {step < 3 && (
          <button
            type="button"
            onClick={() => {
              setStep((s) => Math.min(3, s + 1));
            }}
            className="rounded-md bg-brand-500 px-6 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            {t('next_step')}
          </button>
        )}
      </div>

      {/* Live price preview */}
      {step < 3 && (
        <div className="mt-6 rounded-lg border border-brand-100 bg-brand-50 p-4 text-center">
          <span className="text-sm text-brand-600">{t('total_price')}：</span>
          <span className="text-xl font-bold text-brand-900">
            ¥{price.totalPrice.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}
