'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';

type SavedConfig = {
  id: number;
  name: string;
  updatedAt: string;
};

type SaveLoadBarProps = {
  config: CabinetConfigInput & { id?: number };
  onLoad: (config: CabinetConfigInput & { id: number }) => void;
  onSaved: (id: number) => void;
  onNameChange: (name: string) => void;
  onScreenshot: () => string | null;
};

async function fetchConfigList(): Promise<SavedConfig[]> {
  const res = await fetch('/api/cabinet-configs');
  if (res.ok) {
    const data: SavedConfig[] = await res.json();
    return data;
  }
  return [];
}

export function SaveLoadBar(props: SaveLoadBarProps) {
  const t = useTranslations('CabinetEditor');
  const [savedConfigs, setSavedConfigs] = useState<SavedConfig[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => {
    const load = async () => {
      const configs = await fetchConfigList();
      setSavedConfigs(configs);
    };
    void load();
  }, []);

  async function refreshConfigs() {
    const configs = await fetchConfigList();
    setSavedConfigs(configs);
  }

  async function handleSave() {
    setSaving(true);
    setMessage('');

    const { id, ...data } = props.config;
    const url = id ? `/api/cabinet-configs/${id}` : '/api/cabinet-configs';
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      const result: { id: number } = await res.json();
      props.onSaved(result.id);
      setMessage(t('saved_success'));
      await refreshConfigs();
      setTimeout(() => {
        setMessage('');
      }, 3000);
    }

    setSaving(false);
  }

  async function handleLoad(id: number) {
    const res = await fetch(`/api/cabinet-configs/${id}`);
    if (res.ok) {
      const data: CabinetConfigInput & { id: number } = await res.json();
      props.onLoad({
        id: data.id,
        name: data.name,
        width: data.width,
        height: data.height,
        depth: data.depth,
        material: data.material,
        colorHex: data.colorHex,
        finishType: data.finishType,
        doorStyle: data.doorStyle,
        doorCount: data.doorCount,
        shelves: data.shelves,
        panelThickness: data.panelThickness,
      });
    }
  }

  async function handleDelete(id: number) {
    const res = await fetch(`/api/cabinet-configs/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await refreshConfigs();
    }
  }

  function handleExportScreenshot() {
    const dataUrl = props.onScreenshot();
    if (!dataUrl) {
      return;
    }

    const link = document.createElement('a');
    link.download = `${props.config.name || 'cabinet'}.png`;
    link.href = dataUrl;
    link.click();
  }

  async function handleShare() {
    if (!props.config.id) {
      setMessage(t('save_before_share'));
      setTimeout(() => {
        setMessage('');
      }, 3000);
      return;
    }

    const res = await fetch(`/api/cabinet-configs/${props.config.id}/share`, { method: 'POST' });
    if (res.ok) {
      const { id }: { id: number } = await res.json();
      const url = `${window.location.origin}/api/cabinet-configs/${id}/share`;
      setShareUrl(url);
      await navigator.clipboard.writeText(url);
      setMessage(t('share_link_copied'));
      setTimeout(() => {
        setMessage('');
      }, 3000);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        value={props.config.name}
        onChange={(e) => {
          props.onNameChange(e.target.value);
        }}
        placeholder={t('config_name')}
        className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm"
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="flex-1 rounded bg-amber-700 px-3 py-1.5 text-sm text-white hover:bg-amber-800 disabled:opacity-50"
        >
          {saving ? '...' : t('save')}
        </button>
        <button
          type="button"
          onClick={handleExportScreenshot}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          {t('export_screenshot')}
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          {t('share')}
        </button>
      </div>

      {message && <p className="text-xs text-green-600">{message}</p>}

      {shareUrl && <p className="text-xs break-all text-gray-500">{shareUrl}</p>}

      {savedConfigs.length > 0 && (
        <div className="mt-2 border-t border-gray-200 pt-2">
          <p className="mb-1 text-xs font-medium text-gray-600">{t('load')}</p>
          <ul className="flex flex-col gap-1">
            {savedConfigs.map((cfg) => (
              <li key={cfg.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={async () => {
                    await handleLoad(cfg.id);
                  }}
                  className="flex-1 truncate rounded px-2 py-1 text-left text-xs text-gray-700 hover:bg-gray-100"
                >
                  {cfg.name}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await handleDelete(cfg.id);
                  }}
                  className="rounded px-1.5 py-1 text-xs text-red-500 hover:bg-red-50"
                >
                  {t('delete')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
