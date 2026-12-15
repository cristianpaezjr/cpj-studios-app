import {
  StyleSheet,
  Text as RNText,
  TextInput as RNTextInput,
  type TextInputProps,
  type TextProps,
  type TextStyle,
} from "react-native";
import { fonts } from "./typography";

function resolveFamily(style: TextProps["style"]): TextStyle {
  const flat = StyleSheet.flatten(style) ?? {};
  if (flat.fontFamily) {
    return { fontFamily: flat.fontFamily };
  }
  const w = String(flat.fontWeight ?? "400");
  const numeric = Number.parseInt(w, 10);
  const isBold = w === "bold" || (!Number.isNaN(numeric) && numeric >= 600);
  const isLight = w === "light" || (!Number.isNaN(numeric) && numeric > 0 && numeric <= 300);
  return {
    fontFamily: isBold ? fonts.bold : isLight ? fonts.light : fonts.regular,
    // Dedicated face files — avoid iOS failing to resolve weight variants
    fontWeight: "normal",
  };
}

/** Drop-in Text that always uses Comic Neue. */
export function Text({ style, ...props }: TextProps) {
  return <RNText {...props} style={[style, resolveFamily(style)]} />;
}

/** Drop-in TextInput that always uses Comic Neue. */
export function TextInput({ style, ...props }: TextInputProps) {
  return <RNTextInput {...props} style={[style, resolveFamily(style)]} />;
}
