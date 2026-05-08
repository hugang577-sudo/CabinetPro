'use client';

import { useTranslations } from 'next-intl';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import type { CabinetAction } from './CabinetEditorClient';
import { DimensionControls } from './DimensionControls';
import { DoorStyleControls } from './DoorStyleControls';
import { MaterialControls } from './MaterialControls';
import { ShelfControls } from './ShelfControls';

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
