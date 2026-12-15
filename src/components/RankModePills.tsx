import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { DiscoverRankMode } from "../catalog/filters";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  selected: DiscoverRankMode;
  onSelect: (mode: DiscoverRankMode) => void;
};

const LABELS: { mode: DiscoverRankMode; label: string }[] = [
  { mode: "trending", label: "Trending" },
  { mode: "popular", label: "Popular" },
];

export function RankModePills({ selected, onSelect }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: { flexDirection: "row", gap: 8, marginBottom: 12 },
        pill: {
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 7,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
        },
        pillActive: {
          borderColor: colors.accent,
          backgroundColor: colors.surface,
        },
        label: { color: colors.muted, fontSize: 13, fontWeight: "600" },
        labelActive: { color: colors.text },
      }),
    [colors]
  );

  return (
    <View style={styles.row}>
      {LABELS.map(({ mode, label }) => {
        const active = mode === selected;
        return (
          <Pressable
            key={mode}
            onPress={() => onSelect(mode)}
            style={[styles.pill, active && styles.pillActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
