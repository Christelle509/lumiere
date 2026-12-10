"use client";

import { reader } from "@/lib/content/site-copy";
import type {
  ReaderFont,
  ReaderLeading,
  ReaderPreferences,
  ReaderSize,
  ReaderTheme,
} from "@/lib/reader/preferences";

const sizeOrder: ReaderSize[] = ["petit", "normal", "grand", "tres-grand"];
const fontOrder: ReaderFont[] = ["serif", "sans"];
const leadingOrder: ReaderLeading[] = ["normal", "confortable", "large"];
const themeOrder: ReaderTheme[] = ["clair", "sepia", "sombre"];

function OptionGroup<T extends string>({
  legend,
  values,
  labels,
  current,
  onSelect,
}: {
  legend: string;
  values: T[];
  labels: Record<T, string>;
  current: T;
  onSelect: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend
        className="mb-2 text-xs uppercase tracking-[0.18em]"
        style={{ color: "var(--reader-fg-muted)" }}
      >
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => {
          const active = value === current;
          return (
            <button
              key={value}
              type="button"
              onClick={() => onSelect(value)}
              aria-pressed={active}
              className="min-h-11 rounded-full border px-4 text-sm tracking-wide transition-colors"
              style={{
                borderColor: active ? "var(--reader-accent-strong)" : "var(--reader-border)",
                background: active ? "var(--reader-accent-strong)" : "transparent",
                color: active ? "var(--reader-surface)" : "var(--reader-fg)",
              }}
            >
              {labels[value]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function ReadingSettingsPanel({
  open,
  preferences,
  onChange,
  onClose,
}: {
  open: boolean;
  preferences: ReaderPreferences;
  onChange: (patch: Partial<ReaderPreferences>) => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Fermer les réglages de lecture"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/30"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={reader.settingsLabel}
        className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t px-5 pb-8 pt-5 shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96 sm:rounded-2xl sm:border"
        style={{
          background: "var(--reader-surface)",
          borderColor: "var(--reader-border)",
          color: "var(--reader-fg)",
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <p className="font-serif text-lg">{reader.settingsLabel}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
            style={{ color: "var(--reader-fg-muted)" }}
          >
            ×
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <OptionGroup
            legend={reader.settings.textSize.label}
            values={sizeOrder}
            labels={reader.settings.textSize.options}
            current={preferences.size}
            onSelect={(size) => onChange({ size })}
          />
          <OptionGroup
            legend={reader.settings.font.label}
            values={fontOrder}
            labels={reader.settings.font.options}
            current={preferences.font}
            onSelect={(font) => onChange({ font })}
          />
          <OptionGroup
            legend={reader.settings.leading.label}
            values={leadingOrder}
            labels={reader.settings.leading.options}
            current={preferences.leading}
            onSelect={(leading) => onChange({ leading })}
          />
          <OptionGroup
            legend={reader.settings.theme.label}
            values={themeOrder}
            labels={reader.settings.theme.options}
            current={preferences.theme}
            onSelect={(theme) => onChange({ theme })}
          />
        </div>
      </div>
    </>
  );
}
