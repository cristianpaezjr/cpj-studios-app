import { Pressable, StyleSheet, Text, View } from "react-native";
import type { DiscoverRankMode } from "../catalog/filters";
import { colors } from "../theme/colors";

type Props = {
  selected: DiscoverRankMode;
  onSelect: (mode: DiscoverRankMode) => void;
};

const LABELS: { mode: DiscoverRankMode; label: string }[] = [
  { mode: "trending", label: "Trending" },
  { mode: "popular", label: "Popular" },
];

export function RankModePills({ selected, onSelect }: Props) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {LABELS.map(({ mode, label }) => {
        const active = mode === selected;
        return (
          <Pressable
            key={mode}
            onPress={() => onSelect(mode)}
            style={[styles.pill, active && styles.pillActive]}
            accessibilityRole="tab"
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

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  pill: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: colors.surface,
  },
  pillActive: {
    backgroundColor: "#2A2A30",
    borderWidth: 1,
    borderColor: "rgba(0,220,100,0.45)",
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  labelActive: {
    color: colors.text,
  },
});
