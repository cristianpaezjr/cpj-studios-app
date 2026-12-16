/**
 * App typeface — Bangers (bold comic/action display).
 * Single weight; light/regular/bold map to the same face.
 */
export const fonts = {
  light: "Bangers_400Regular",
  regular: "Bangers_400Regular",
  bold: "Bangers_400Regular",
} as const;

/** Base text style — spread into StyleSheets or Text `style`. */
export const type = {
  regular: { fontFamily: fonts.regular },
  bold: { fontFamily: fonts.bold },
  light: { fontFamily: fonts.light },
} as const;
