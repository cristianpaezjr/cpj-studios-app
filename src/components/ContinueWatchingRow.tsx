import { useMemo } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Text } from "@/src/theme/AppText";
import {
  formatResumeLabel,
  type ContinueItem,
} from "@/src/library/continue";
import { useTheme } from "@/src/theme/ThemeContext";

type Props = {
  items: ContinueItem[];
  onPressItem: (item: ContinueItem) => void;
};

/**
 * Horizontal “Continue watching / reading” shelf.
 */
export function ContinueWatchingRow({ items, onPressItem }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: { gap: 10, paddingRight: 8 },
        card: {
          width: 112,
          borderRadius: 12,
          overflow: "hidden",
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
        },
        cover: {
          width: "100%",
          height: 148,
          backgroundColor: colors.line,
        },
        meta: { paddingHorizontal: 8, paddingVertical: 8, gap: 2 },
        name: {
          color: colors.text,
          fontSize: 12,
          fontWeight: "700",
        },
        chip: {
          color: colors.accent,
          fontSize: 10,
          fontWeight: "700",
        },
      }),
    [colors]
  );

  if (items.length === 0) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {items.map((item) => (
        <Pressable
          key={item.titleId}
          style={styles.card}
          onPress={() => onPressItem(item)}
          accessibilityRole="button"
          accessibilityLabel={`Continue ${item.title.title}`}
        >
          <Image
            source={{ uri: item.title.cover_url }}
            style={styles.cover}
            resizeMode="cover"
          />
          <View style={styles.meta}>
            <Text style={styles.name} numberOfLines={2}>
              {item.title.title}
            </Text>
            <Text style={styles.chip} numberOfLines={1}>
              {formatResumeLabel(item.resume)}
            </Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}
