'use client';

import { useTranslations } from 'next-intl';
import type { CabinetAction } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/CabinetEditorClient';
import { DimensionControls } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/DimensionControls';
import { DoorStyleControls } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/DoorStyleControls';
import { MaterialControls } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/MaterialControls';
import { ShelfControls } from '@/app/[locale]/(auth)/dashboard/cabinet-editor/_components/ShelfControls';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';

type ControlPanelProps = {
  config: CabinetConfigInput;
  dispatch: React.ActionDispatch<[action: CabinetAction]>;
};

export function ControlPanel(props: ControlPanelProps) {
  const t = useTranslations('CabinetEditor');

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-700">{t('dimensions')}</h3>
        <DimensionControls config={props.config} dispatch={props.dispatch} />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-700">{t('material')}</h3>
        <MaterialControls config={props.config} dispatch={props.dispatch} />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-700">{t('door_style')}</h3>
        <DoorStyleControls config={props.config} dispatch={props.dispatch} />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-700">{t('shelves')}</h3>
        <ShelfControls config={props.config} dispatch={props.dispatch} />
      </section>
    </div>
  );
}
