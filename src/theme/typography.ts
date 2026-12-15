/**
 * App typeface — Comic Neue (cleaner comic display).
 * Use these family names with expo-google-fonts loaded faces.
 */
export const fonts = {
  light: "ComicNeue_300Light",
  regular: "ComicNeue_400Regular",
  bold: "ComicNeue_700Bold",
} as const;

/** Base text style — spread into StyleSheets or Text `style`. */
export const type = {
  regular: { fontFamily: fonts.regular },
  bold: { fontFamily: fonts.bold },
  light: { fontFamily: fonts.light },
} as const;
