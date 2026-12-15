import { useMemo } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { TicketKind } from "../monetization/types";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  kind: TicketKind;
  title: string;
  subtitle: string;
  stub: string;
  onPress: () => void;
  wide?: boolean;
  image?: number;
};

const KIND_LABEL: Record<TicketKind, string> = {
  house_ad: "AD",
  tickets: "TICKETS",
  studio_pass: "PASS",
  shop: "SHOP",
};

export function TicketCard({
  kind,
  title,
  subtitle,
  stub,
  onPress,
  wide,
  image,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          width: wide ? "100%" : 168,
          minHeight: wide ? 88 : 96,
          flexDirection: "row",
          borderRadius: 12,
          overflow: "hidden",
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
        },
        art: {
          width: wide ? 72 : 56,
          alignSelf: "stretch",
          backgroundColor: colors.bg,
          alignItems: "center",
          justifyContent: "center",
          padding: 6,
        },
        artImg: {
          width: wide ? 56 : 44,
          height: wide ? 56 : 44,
        },
        stub: {
          width: wide ? 56 : 48,
          backgroundColor: colors.accent,
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 4,
        },
        stubText: {
          color: colors.onAccent,
          fontSize: 10,
          fontWeight: "900",
          letterSpacing: 0.6,
          textAlign: "center",
          transform: [{ rotate: "-90deg" }],
          width: 72,
        },
        perforations: {
          width: 10,
          justifyContent: "space-evenly",
          alignItems: "center",
          backgroundColor: colors.surface,
          borderLeftWidth: 1,
          borderRightWidth: 1,
          borderColor: colors.line,
          borderStyle: "dashed",
        },
        hole: {
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: colors.bg,
        },
        body: {
          flex: 1,
          paddingHorizontal: 12,
          paddingVertical: 10,
          justifyContent: "center",
          gap: 2,
        },
        kind: {
          color: colors.accent,
          fontSize: 9,
          fontWeight: "800",
          letterSpacing: 0.8,
        },
        title: {
          color: colors.text,
          fontSize: 14,
          fontWeight: "800",
        },
        subtitle: {
          color: colors.muted,
          fontSize: 11,
          marginTop: 2,
        },
        stubBadge: {
          marginTop: 6,
          alignSelf: "flex-start",
          paddingHorizontal: 8,
          paddingVertical: 3,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: colors.accent,
        },
        stubBadgeText: {
          color: colors.accent,
          fontSize: 10,
          fontWeight: "800",
        },
      }),
    [colors]
  );

  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${KIND_LABEL[kind]}: ${title}`}
    >
      {image != null ? (
        <View style={styles.art}>
          <Image source={image} style={styles.artImg} resizeMode="contain" />
        </View>
      ) : (
        <View style={styles.stub}>
          <Text style={styles.stubText}>{stub}</Text>
        </View>
      )}
      <View style={styles.perforations}>
        <View style={styles.hole} />
        <View style={styles.hole} />
        <View style={styles.hole} />
        <View style={styles.hole} />
      </View>
      <View style={styles.body}>
        <Text style={styles.kind}>{KIND_LABEL[kind]}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {subtitle}
        </Text>
        <View style={styles.stubBadge}>
          <Text style={styles.stubBadgeText}>{stub}</Text>
        </View>
      </View>
    </Pressable>
  );
}
