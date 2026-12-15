import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  text: string;
};

/** Split CMS page text into spaced paragraphs for reading preview. */
export function splitParagraphs(text: string): string[] {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

export function BookPageBody({ text }: Props) {
  const { colors } = useTheme();
  const paragraphs = useMemo(() => splitParagraphs(text), [text]);
  const styles = useMemo(
    () =>
      StyleSheet.create({
        stack: { gap: 16, width: "100%", maxWidth: "100%" },
        para: {
          color: colors.text,
          fontSize: 17,
          lineHeight: 28,
          width: "100%",
          flexShrink: 1,
        },
      }),
    [colors]
  );

  if (paragraphs.length === 0) return null;

  return (
    <View style={styles.stack}>
      {paragraphs.map((para, i) => (
        <Text key={i} style={styles.para}>
          {para}
        </Text>
      ))}
    </View>
  );
}
