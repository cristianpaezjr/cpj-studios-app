export type ThemeMode = "dark" | "light";

export type ThemeColors = {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  onAccent: string;
  line: string;
  danger: string;
  overlay: string;
};

export const darkColors: ThemeColors = {
  bg: "#0E0E10",
  surface: "#1A1A1F",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  accent: "#89CFF0",
  onAccent: "#000000",
  line: "#2E2E36",
  danger: "#F87171",
  overlay: "rgba(0,0,0,0.55)",
};

export const lightColors: ThemeColors = {
  bg: "#F4F5F7",
  surface: "#FFFFFF",
  text: "#111114",
  muted: "#6B7280",
  accent: "#89CFF0",
  onAccent: "#000000",
  line: "#E5E7EB",
  danger: "#DC2626",
  overlay: "rgba(17,17,20,0.35)",
};

export function colorsFor(mode: ThemeMode): ThemeColors {
  return mode === "light" ? lightColors : darkColors;
}
