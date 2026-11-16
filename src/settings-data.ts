import { sanitizeWidth } from './render.ts';

export interface DeclartSettings {
  /** "auto" follows Obsidian's light/dark mode; otherwise a built-in theme name. */
  theme: string;
  /** Canvas width in pixels; unset means automatic. */
  width?: number;
}

export const DEFAULT_SETTINGS: DeclartSettings = { theme: 'auto' };

/** Turns whatever was stored in data.json into valid settings; never throws. */
export function normalizeSettings(raw: unknown): DeclartSettings {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return { ...DEFAULT_SETTINGS };
  const stored = raw as Record<string, unknown>;
  const theme =
    typeof stored.theme === 'string' && stored.theme !== '' ? stored.theme : DEFAULT_SETTINGS.theme;
  const width = sanitizeWidth(stored.width);
  return width === undefined ? { theme } : { theme, width };
}
