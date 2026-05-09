'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

type MaterialData = {
  id: string;
  color: string;
  hardness: number;
  durability: number;
  moisture: number;
  weight: number;
  priceRange: string;
  grain: string;
  eco: string;
  bestFor: string;
};

const materials: MaterialData[] = [
  {
    id: 'solid_oak',
    color: '#8B6914',
    hardness: 85,
    durability: 90,
    moisture: 60,
    weight: 75,
    priceRange: '¥1,500-2,500/m³',
    grain: '粗犷明显',
    eco: 'A级',
    bestFor: '高端展示柜、品牌专卖店',
  },
  {
    id: 'solid_walnut',
    color: '#3E2723',
    hardness: 80,
    durability: 85,
    moisture: 55,
    weight: 70,
    priceRange: '¥2,000-3,500/m³',
    grain: '细腻流畅',
    eco: 'A级',
    bestFor: '奢侈品柜台、艺术画廊',
  },
  {
    id: 'solid_cherry',
    color: '#8B2500',
    hardness: 70,
    durability: 80,
    moisture: 50,
    weight: 65,
    priceRange: '¥1,800-2,800/m³',
    grain: '温润细腻',
    eco: 'A级',
    bestFor: '珠宝展柜、温馨店铺',
  },
  {
    id: 'solid_maple',
    color: '#DEB887',
    hardness: 90,
    durability: 88,
    moisture: 55,
    weight: 78,
    priceRange: '¥1,600-2,600/m³',
    grain: '淡雅均匀',
    eco: 'A级',
    bestFor: '现代简约风格、科技产品展示',
  },
  {
    id: 'plywood_birch',
    color: '#F5DEB3',
    hardness: 60,
    durability: 70,
    moisture: 65,
    weight: 55,
    priceRange: '¥600-1,000/m³',
    grain: '均匀清淡',
    eco: 'E1级',
    bestFor: '快时尚、临时展位、季节性橱窗',
  },
  {
    id: 'plywood_oak',
    color: '#C4A070',
    hardness: 65,
    durability: 75,
    moisture: 70,
    weight: 60,
    priceRange: '¥800-1,300/m³',
    grain: '仿实木纹理',
    eco: 'E1级',
    bestFor: '连锁门店批量采购',
  },
  {
    id: 'mdf',
    color: '#A0A0A0',
    hardness: 50,
    durability: 55,
    moisture: 40,
    weight: 80,
    priceRange: '¥300-600/m³',
    grain: '无天然纹理',
    eco: 'E0/E1级',
    bestFor: '预算有限、需要喷漆的异形柜体',
  },
];

const materialLabels: Record<string, string> = {
  solid_oak: '实木橡木',
  solid_walnut: '实木胡桃木',
  solid_cherry: '实木樱桃木',
  solid_maple: '实木枫木',
  plywood_birch: '桦木胶合板',
  plywood_oak: '橡木胶合板',
  mdf: '中密度纤维板',
};

function CompareBar(props: {
  label: string;
  leftValue: number;
  rightValue: number;
  leftColor: string;
  rightColor: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-brand-900">{props.label}</span>
        <span className="text-xs text-gray-500">
          {props.leftValue} vs {props.rightValue}
        </span>
      </div>
      <div className="flex gap-1">
        <div className="h-3 flex-1 overflow-hidden rounded-l-full bg-gray-100">
          <div
            className="h-full rounded-l-full transition-all duration-500"
            style={{ width: `${props.leftValue}%`, backgroundColor: props.leftColor }}
          />
        </div>
        <div className="h-3 flex-1 overflow-hidden rounded-r-full bg-gray-100">
          <div
            className="h-full rounded-r-full transition-all duration-500"
            style={{ width: `${props.rightValue}%`, backgroundColor: props.rightColor }}
          />
        </div>
      </div>
    </div>
  );
}

function MaterialDetailCard(props: {
  material: MaterialData;
  t: ReturnType<typeof useTranslations<'MaterialCompare'>>;
}) {
  const { material, t } = props;
  return (
    <div className="rounded-xl border border-brand-100 p-5">
      <div className="mb-3 flex items-center gap-3">
        <div className="size-8 rounded-lg" style={{ backgroundColor: material.color }} />
        <h3 className="font-bold text-brand-900">{materialLabels[material.id]}</h3>
      </div>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-brand-600">{t('property_price')}</dt>
          <dd className="font-medium text-brand-900">{material.priceRange}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-brand-600">{t('property_grain')}</dt>
          <dd className="font-medium text-brand-900">{material.grain}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-brand-600">{t('property_eco')}</dt>
          <dd className="font-medium text-brand-900">{material.eco}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-brand-600">{t('best_for')}</dt>
          <dd className="text-right font-medium text-brand-900">{material.bestFor}</dd>
        </div>
      </dl>
    </div>
  );
}

export function MaterialCompareClient() {
  const t = useTranslations('MaterialCompare');
  const [leftId, setLeftId] = useState('solid_oak');
  const [rightId, setRightId] = useState('plywood_oak');
  const [sliderPos, setSliderPos] = useState(50);

  const left = materials.find((m) => m.id === leftId) ?? materials[0];
  const right = materials.find((m) => m.id === rightId) ?? materials[1];

  if (!left || !right) {
    return null;
  }

  return (
    <div className="space-y-10">
      {/* Material selectors */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label htmlFor="select-left" className="mb-2 block text-sm font-medium text-brand-900">
            {t('select_left')}
          </label>
          <select
            id="select-left"
            value={leftId}
            onChange={(e) => {
              setLeftId(e.target.value);
            }}
            className="w-full rounded-lg border border-brand-200 px-3 py-2 text-sm text-brand-900"
          >
            {materials.map((m) => (
              <option key={m.id} value={m.id}>
                {materialLabels[m.id]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="select-right" className="mb-2 block text-sm font-medium text-brand-900">
            {t('select_right')}
          </label>
          <select
            id="select-right"
            value={rightId}
            onChange={(e) => {
              setRightId(e.target.value);
            }}
            className="w-full rounded-lg border border-brand-200 px-3 py-2 text-sm text-brand-900"
          >
            {materials.map((m) => (
              <option key={m.id} value={m.id}>
                {materialLabels[m.id]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual comparison slider */}
      <div className="relative overflow-hidden rounded-xl border border-brand-100">
        <div className="flex h-48">
          <div
            className="flex items-center justify-center transition-all duration-300"
            style={{ width: `${sliderPos}%`, backgroundColor: left.color }}
          >
            <div className="text-center text-white">
              <p className="text-lg font-bold">{materialLabels[left.id]}</p>
              <p className="mt-1 text-sm opacity-80">{left.grain}</p>
            </div>
          </div>
          <div
            className="flex items-center justify-center transition-all duration-300"
            style={{ width: `${100 - sliderPos}%`, backgroundColor: right.color }}
          >
            <div className="text-center text-white">
              <p className="text-lg font-bold">{materialLabels[right.id]}</p>
              <p className="mt-1 text-sm opacity-80">{right.grain}</p>
            </div>
          </div>
        </div>
        <input
          type="range"
          min={10}
          max={90}
          value={sliderPos}
          onChange={(e) => {
            setSliderPos(Number(e.target.value));
          }}
          className="absolute inset-x-0 bottom-2 mx-4 accent-white opacity-70"
        />
      </div>

      {/* Property comparison bars */}
      <div className="rounded-xl border border-brand-100 bg-white p-6">
        <div className="space-y-5">
          <CompareBar
            label={t('property_hardness')}
            leftValue={left.hardness}
            rightValue={right.hardness}
            leftColor={left.color}
            rightColor={right.color}
          />
          <CompareBar
            label={t('property_durability')}
            leftValue={left.durability}
            rightValue={right.durability}
            leftColor={left.color}
            rightColor={right.color}
          />
          <CompareBar
            label={t('property_moisture')}
            leftValue={left.moisture}
            rightValue={right.moisture}
            leftColor={left.color}
            rightColor={right.color}
          />
          <CompareBar
            label={t('property_weight')}
            leftValue={left.weight}
            rightValue={right.weight}
            leftColor={left.color}
            rightColor={right.color}
          />
        </div>
      </div>

      {/* Detail cards */}
      <div className="grid gap-6 md:grid-cols-2">
        <MaterialDetailCard material={left} t={t} />
        <MaterialDetailCard material={right} t={t} />
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href={`/cabinet-editor/?material=${leftId}`}
          className="rounded-md bg-brand-500 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          {materialLabels[leftId]} — {t('choose_this')}
        </a>
        <a
          href={`/cabinet-editor/?material=${rightId}`}
          className="rounded-md border-2 border-brand-500 px-6 py-3 text-center text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
        >
          {materialLabels[rightId]} — {t('choose_this')}
        </a>
      </div>
    </div>
  );
}
