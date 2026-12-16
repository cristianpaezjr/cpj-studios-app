import { useMemo } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Title } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

type Props = {
  titles: Title[];
  onPressTitle: (title: Title) => void;
  chip?: string;
};

/** Horizontal cover rail (New for you, etc.). */
export function TitleRail({ titles, onPressTitle, chip }: Props) {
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

  if (titles.length === 0) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {titles.map((title) => (
        <Pressable
          key={title.id}
          style={styles.card}
          onPress={() => onPressTitle(title)}
          accessibilityRole="button"
          accessibilityLabel={title.title}
        >
          <Image
            source={{ uri: title.cover_url }}
            style={styles.cover}
            resizeMode="cover"
            fadeDuration={0}
          />
          <View style={styles.meta}>
            <Text style={styles.name} numberOfLines={2}>
              {title.title}
            </Text>
            {chip ? (
              <Text style={styles.chip} numberOfLines={1}>
                {chip}
              </Text>
            ) : null}
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}
