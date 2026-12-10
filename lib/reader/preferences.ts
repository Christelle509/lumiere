// Préférences de lecture (taille, police, interligne, thème) — persistées en
// localStorage uniquement. Volontairement pas de requête Supabase ici : ce
// sont des préférences d'appareil, pas des données de compte.

export type ReaderTheme = "clair" | "sepia" | "sombre";
export type ReaderFont = "serif" | "sans";
export type ReaderSize = "petit" | "normal" | "grand" | "tres-grand";
export type ReaderLeading = "normal" | "confortable" | "large";

export type ReaderPreferences = {
  theme: ReaderTheme;
  font: ReaderFont;
  size: ReaderSize;
  leading: ReaderLeading;
};

export const READER_PREFERENCES_STORAGE_KEY = "lumiere:reader:preferences";

export const defaultReaderPreferences: ReaderPreferences = {
  theme: "clair",
  font: "serif",
  size: "normal",
  leading: "normal",
};

const THEMES: ReaderTheme[] = ["clair", "sepia", "sombre"];
const FONTS: ReaderFont[] = ["serif", "sans"];
const SIZES: ReaderSize[] = ["petit", "normal", "grand", "tres-grand"];
const LEADINGS: ReaderLeading[] = ["normal", "confortable", "large"];

function isValid<T>(list: T[], value: unknown): value is T {
  return typeof value === "string" && (list as unknown[]).includes(value);
}

function sanitize(candidate: unknown): ReaderPreferences {
  if (!candidate || typeof candidate !== "object") return defaultReaderPreferences;
  const c = candidate as Record<string, unknown>;
  return {
    theme: isValid(THEMES, c.theme) ? c.theme : defaultReaderPreferences.theme,
    font: isValid(FONTS, c.font) ? c.font : defaultReaderPreferences.font,
    size: isValid(SIZES, c.size) ? c.size : defaultReaderPreferences.size,
    leading: isValid(LEADINGS, c.leading) ? c.leading : defaultReaderPreferences.leading,
  };
}

export function readStoredPreferences(): ReaderPreferences {
  if (typeof window === "undefined") return defaultReaderPreferences;
  try {
    const raw = window.localStorage.getItem(READER_PREFERENCES_STORAGE_KEY);
    if (!raw) return defaultReaderPreferences;
    return sanitize(JSON.parse(raw));
  } catch {
    return defaultReaderPreferences;
  }
}

export function writeStoredPreferences(prefs: ReaderPreferences) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(READER_PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // localStorage indisponible (navigation privée, quota...) — préférence
    // simplement non persistée, l'expérience reste fonctionnelle.
  }
}

// Script inline exécuté de façon synchrone avant la peinture du navigateur,
// pour appliquer les préférences sauvegardées sans flash visuel (voir
// next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md).
// Doit rester cohérent avec `readStoredPreferences` ci-dessus.
export const READER_PREFERENCES_SYNC_SCRIPT = `(function(){try{var raw=localStorage.getItem(${JSON.stringify(
  READER_PREFERENCES_STORAGE_KEY
)});if(!raw)return;var p=JSON.parse(raw);var el=document.getElementById("lumiere-reader-root");if(!el)return;var themes=${JSON.stringify(
  THEMES
)};var fonts=${JSON.stringify(FONTS)};var sizes=${JSON.stringify(
  SIZES
)};var leadings=${JSON.stringify(
  LEADINGS
)};if(themes.indexOf(p.theme)>-1)el.setAttribute("data-reader-theme",p.theme);if(fonts.indexOf(p.font)>-1)el.setAttribute("data-reader-font",p.font);if(sizes.indexOf(p.size)>-1)el.setAttribute("data-reader-size",p.size);if(leadings.indexOf(p.leading)>-1)el.setAttribute("data-reader-leading",p.leading);}catch(e){}})();`;
