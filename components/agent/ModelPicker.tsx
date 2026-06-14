"use client";

import { useCallback, useEffect, useState } from "react";
import { api, type Provider } from "@/lib/api";

export interface ModelSelection {
  provider: Provider;
  model: string;
  apiKey: string;
}

interface ModelPickerProps {
  value: ModelSelection;
  onChange: (v: ModelSelection) => void;
  disabled?: boolean;
}

const TABS: { id: Provider; label: string; needsKey: boolean }[] = [
  { id: "ollama", label: "Local (Ollama)", needsKey: false },
  { id: "grok", label: "Grok (xAI)", needsKey: true },
  { id: "openai", label: "OpenAI", needsKey: true },
];

export function ModelPicker({ value, onChange, disabled }: ModelPickerProps) {
  const [models, setModels] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const loadOllama = useCallback(async () => {
    setLoading(true);
    setNote(null);
    try {
      const [health, system] = await Promise.allSettled([api.ollamaHealth(), api.systemInfo()]);
      if (health.status === "fulfilled" && health.value.available) {
        const list = health.value.models;
        setModels(list);
        const recommended =
          system.status === "fulfilled" ? system.value.recommended : null;
        const next = recommended && list.includes(recommended) ? recommended : list[0];
        if (next && next !== value.model) onChange({ ...value, model: next });
        if (recommended) setNote(`Best for your PC: ${recommended}`);
        if (list.length === 0) setNote("Ollama is running but has no models. Run: ollama pull llama3.2");
      } else {
        setModels([]);
        setNote("Ollama not detected on :11434. Start it (ollama serve) or use an API model.");
      }
    } catch {
      setModels([]);
      setNote("Couldn't reach the backend. Is it running on :8000?");
    } finally {
      setLoading(false);
    }
  }, [onChange, value]);

  const loadCloud = useCallback(
    async (provider: Provider, key: string) => {
      if (!key.trim()) {
        setModels([]);
        setNote("Enter your API key, then load models.");
        return;
      }
      setLoading(true);
      setNote(null);
      try {
        const r = provider === "grok" ? await api.xaiModels(key) : await api.openaiModels(key);
        setModels(r.models);
        if (r.error) setNote(r.error);
        else if (r.models.length && !r.models.includes(value.model)) {
          onChange({ ...value, model: r.models[0] });
        }
      } catch (e) {
        setNote((e as Error).message);
      } finally {
        setLoading(false);
      }
    },
    [onChange, value],
  );

  // Auto-load local models on mount / when switching to Ollama.
  useEffect(() => {
    if (value.provider === "ollama") loadOllama();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.provider]);

  const setProvider = (provider: Provider) => {
    if (disabled) return;
    setModels([]);
    onChange({ provider, model: "", apiKey: provider === value.provider ? value.apiKey : "" });
  };

  const activeTab = TABS.find((t) => t.id === value.provider)!;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            disabled={disabled}
            onClick={() => setProvider(tab.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${
              value.provider === tab.id
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-text-tertiary hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab.needsKey && (
        <div className="flex gap-2">
          <input
            type="password"
            value={value.apiKey}
            disabled={disabled}
            placeholder={`${activeTab.label} API key`}
            onChange={(e) => onChange({ ...value, apiKey: e.target.value })}
            className="min-w-0 flex-1 rounded-md border border-border bg-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            disabled={disabled || loading}
            onClick={() => loadCloud(value.provider, value.apiKey)}
            className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-elevated disabled:opacity-50"
          >
            {loading ? "…" : "Load"}
          </button>
        </div>
      )}

      <div className="flex items-center gap-2">
        <select
          value={value.model}
          disabled={disabled || models.length === 0}
          onChange={(e) => onChange({ ...value, model: e.target.value })}
          className="min-w-0 flex-1 rounded-md border border-border bg-elevated px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none disabled:opacity-50"
        >
          {models.length === 0 ? (
            <option value="">{loading ? "Loading models…" : "No models"}</option>
          ) : (
            models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))
          )}
        </select>
        {value.provider === "ollama" && (
          <button
            type="button"
            disabled={disabled || loading}
            onClick={loadOllama}
            className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-elevated disabled:opacity-50"
            title="Refresh local models"
          >
            ↻
          </button>
        )}
      </div>

      {note && <p className="text-xs text-text-muted">{note}</p>}
    </div>
  );
}
