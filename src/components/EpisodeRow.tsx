import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  label: string;
  meta: string;
  onPress: () => void;
};

export function EpisodeRow({ label, meta, onPress }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          backgroundColor: colors.surface,
          borderRadius: 12,
          padding: 14,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        },
        copy: { flex: 1 },
        label: {
          color: colors.text,
          fontSize: 14,
          fontWeight: "600",
          marginBottom: 2,
        },
        meta: { color: colors.muted, fontSize: 12 },
        cta: { color: colors.accent, fontWeight: "700", fontSize: 12 },
      }),
    [colors]
  );

  return (
    <Pressable onPress={onPress} style={styles.row} accessibilityRole="button">
      <View style={styles.copy}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
      <Text style={styles.cta}>Open</Text>
    </Pressable>
  );
}
