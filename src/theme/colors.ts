import { darkColors, type ThemeColors } from "./palettes";

/**
 * Static fallback for module-level defaults.
 * Prefer `useTheme().colors` in components so day/night updates apply.
 */
export const colors: ThemeColors = darkColors;
export type { ThemeColors };
