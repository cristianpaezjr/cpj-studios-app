import { useMemo, type ReactNode } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Title } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: Title;
  onPress: () => void;
  onLongPress?: () => void;
  trailing?: string;
  trailingNode?: ReactNode;
  onTrailingPress?: () => void;
  trailingAccessibilityLabel?: string;
};

export function TitleCard({
  title,
  onPress,
  onLongPress,
  trailing,
  trailingNode,
  onTrailingPress,
  trailingAccessibilityLabel,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          backgroundColor: colors.surface,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.line,
          padding: 8,
        },
        cover: {
          width: 56,
          height: 72,
          borderRadius: 8,
          backgroundColor: colors.line,
        },
        copy: { flex: 1 },
        name: {
          color: colors.text,
          fontSize: 14,
          fontWeight: "600",
          marginBottom: 2,
        },
        meta: {
          color: colors.muted,
          fontSize: 12,
          textTransform: "capitalize",
        },
        chip: {
          color: colors.accent,
          fontSize: 11,
          borderWidth: 1,
          borderColor: colors.accent,
          borderRadius: 999,
          paddingHorizontal: 8,
          paddingVertical: 4,
          overflow: "hidden",
          maxWidth: 120,
        },
        trailingHit: {
          padding: 6,
        },
      }),
    [colors]
  );

  const end =
    trailingNode != null ? (
      onTrailingPress ? (
        <Pressable
          onPress={onTrailingPress}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={trailingAccessibilityLabel}
          style={styles.trailingHit}
        >
          {trailingNode}
        </Pressable>
      ) : (
        trailingNode
      )
    ) : trailing ? (
      <Text style={styles.chip} numberOfLines={1}>
        {trailing}
      </Text>
    ) : null;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.row}
      accessibilityRole="button"
    >
      <Image source={{ uri: title.cover_url }} style={styles.cover} />
      <View style={styles.copy}>
        <Text style={styles.name} numberOfLines={2}>
          {title.title}
        </Text>
        <Text style={styles.meta}>
          {title.type}
          {(title.tags ?? [])[0] ? ` · ${(title.tags ?? [])[0]}` : ""}
        </Text>
      </View>
      {end}
    </Pressable>
  );
}
