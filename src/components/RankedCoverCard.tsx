import { useMemo } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Title } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: Title;
  rank: number;
  deltaLabel: string;
  deltaUp: boolean;
  onPress: () => void;
};

export function RankedCoverCard({
  title,
  rank,
  deltaLabel,
  deltaUp,
  onPress,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: { width: 118 },
        coverWrap: {
          width: 118,
          height: 158,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: colors.surface,
        },
        cover: { width: "100%", height: "100%" },
        rankOverlay: {
          position: "absolute",
          left: 6,
          bottom: 2,
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 4,
        },
        rank: {
          color: "#fff",
          fontSize: 34,
          fontWeight: "900",
          lineHeight: 36,
          textShadowColor: "rgba(0,0,0,0.55)",
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 2,
        },
        delta: {
          fontSize: 10,
          fontWeight: "700",
          marginBottom: 6,
        },
        deltaUp: { color: colors.accent },
        deltaFlat: { color: colors.muted },
        name: {
          color: colors.text,
          fontSize: 12,
          fontWeight: "600",
          marginTop: 6,
        },
        meta: {
          color: colors.muted,
          fontSize: 11,
          marginTop: 2,
          textTransform: "capitalize",
        },
      }),
    [colors]
  );

  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${rank}. ${title.title}`}
    >
      <View style={styles.coverWrap}>
        <Image source={{ uri: title.cover_url }} style={styles.cover} />
        <View style={styles.rankOverlay} pointerEvents="none">
          <Text style={styles.rank}>{rank}</Text>
          <Text
            style={[styles.delta, deltaUp ? styles.deltaUp : styles.deltaFlat]}
          >
            {deltaLabel}
          </Text>
        </View>
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {title.title}
      </Text>
      <Text style={styles.meta} numberOfLines={1}>
        {title.type}
        {title.tags[0] ? ` · ${title.tags[0]}` : ""}
      </Text>
    </Pressable>
  );
}
