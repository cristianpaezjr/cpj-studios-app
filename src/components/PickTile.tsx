import { useMemo } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Title } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: Title;
  badge: "UP" | "NEW" | null;
  note: string;
  onPress: () => void;
};

export function PickTile({ title, badge, note, onPress }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        tile: { width: "31.5%" },
        coverWrap: {
          width: "100%",
          aspectRatio: 3 / 4,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: colors.surface,
        },
        cover: { width: "100%", height: "100%" },
        badge: {
          position: "absolute",
          top: 6,
          left: 6,
          minWidth: 28,
          height: 22,
          borderRadius: 999,
          paddingHorizontal: 6,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111",
          borderWidth: 1.5,
          borderColor: colors.accent,
        },
        badgeUp: {
          backgroundColor: colors.accent,
          borderColor: colors.accent,
        },
        badgeText: {
          color: colors.accent,
          fontSize: 8,
          fontWeight: "800",
        },
        badgeTextUp: { color: colors.onAccent },
        note: {
          marginTop: 6,
          color: colors.accent,
          fontSize: 11,
          fontWeight: "600",
          lineHeight: 14,
          minHeight: 28,
        },
      }),
    [colors]
  );

  return (
    <Pressable
      onPress={onPress}
      style={styles.tile}
      accessibilityRole="button"
      accessibilityLabel={title.title}
    >
      <View style={styles.coverWrap}>
        <Image source={{ uri: title.cover_url }} style={styles.cover} />
        {badge ? (
          <View style={[styles.badge, badge === "UP" && styles.badgeUp]}>
            <Text
              style={[styles.badgeText, badge === "UP" && styles.badgeTextUp]}
            >
              {badge}
            </Text>
          </View>
        ) : null}
      </View>
      <Text style={styles.note} numberOfLines={2}>
        {note}
      </Text>
    </Pressable>
  );
}
