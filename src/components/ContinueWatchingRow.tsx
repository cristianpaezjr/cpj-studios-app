import { useMemo } from "react";
import {
  Alert,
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
  onRemoveItem?: (item: ContinueItem) => void;
};

/**
 * Horizontal “Continue watching / reading” shelf.
 * Long-press a card to remove it from Continue.
 */
export function ContinueWatchingRow({
  items,
  onPressItem,
  onRemoveItem,
}: Props) {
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
          onLongPress={() => {
            if (!onRemoveItem) return;
            Alert.alert(
              "Remove from Continue?",
              `Clear progress for “${item.title.title}”.`,
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Remove",
                  style: "destructive",
                  onPress: () => onRemoveItem(item),
                },
              ]
            );
          }}
          delayLongPress={380}
          accessibilityRole="button"
          accessibilityLabel={`Continue ${item.title.title}. Long press to remove.`}
        >
          <Image
            source={{ uri: item.title.cover_url }}
            style={styles.cover}
            resizeMode="cover"
            fadeDuration={0}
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
