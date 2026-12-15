import { useMemo } from "react";
import { ScrollView, Pressable, StyleSheet } from "react-native";
import { Text } from "@/src/theme/AppText";
import {
  DISCOVER_CATEGORIES,
  type DiscoverCategory,
} from "../catalog/filters";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  selected: DiscoverCategory;
  onSelect: (category: DiscoverCategory) => void;
  categories?: readonly DiscoverCategory[];
};

export function CategoryChips({
  selected,
  onSelect,
  categories = DISCOVER_CATEGORIES,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: { gap: 8, paddingVertical: 4 },
        chip: {
          borderWidth: 1,
          borderColor: colors.line,
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 8,
          backgroundColor: colors.surface,
        },
        chipActive: {
          backgroundColor: colors.accent,
          borderColor: colors.accent,
        },
        label: {
          color: colors.muted,
          fontSize: 13,
          fontWeight: "600",
        },
        labelActive: {
          color: colors.onAccent,
        },
      }),
    [colors]
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map((category) => {
        const active = category === selected;
        return (
          <Pressable
            key={category}
            onPress={() => onSelect(category)}
            style={[styles.chip, active && styles.chipActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {category}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
