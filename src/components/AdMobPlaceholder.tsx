import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { AdBannerSize } from "@/src/monetization/ads";
import type { AdSlotId } from "@/src/monetization/types";
import { useTheme } from "@/src/theme/ThemeContext";

export type AdMobPlaceholderSize = AdBannerSize;

type Props = {
  slotId: AdSlotId;
  size?: AdBannerSize;
  unitId?: string;
  onPress?: () => void;
};

const HEIGHT: Record<AdBannerSize, number> = {
  banner: 50,
  largeBanner: 100,
  mediumRectangle: 250,
};

/**
 * Visual stand-in for a Google AdMob banner / adaptive slot.
 * Not a live SDK — layout + “Test Ad” chrome only.
 */
export function AdMobPlaceholder({
  slotId,
  size = "largeBanner",
  unitId,
  onPress,
}: Props) {
  const { colors, mode } = useTheme();
  const h = HEIGHT[size];
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          width: "100%",
          minHeight: h,
          borderRadius: 4,
          overflow: "hidden",
          backgroundColor: mode === "light" ? "#F5F5F5" : "#1C1C1E",
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: mode === "light" ? "#D0D0D0" : "#3A3A3C",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 10,
        },
        badge: {
          position: "absolute",
          top: 6,
          left: 6,
          backgroundColor: "#34A853",
          paddingHorizontal: 6,
          paddingVertical: 2,
          borderRadius: 2,
        },
        badgeText: {
          color: "#FFFFFF",
          fontSize: 9,
          fontWeight: "800",
          letterSpacing: 0.3,
        },
        advertiser: {
          color: mode === "light" ? "#5F6368" : "#9AA0A6",
          fontSize: 10,
          fontWeight: "600",
          marginBottom: 4,
          textTransform: "uppercase",
          letterSpacing: 0.6,
        },
        headline: {
          color: colors.text,
          fontSize: size === "banner" ? 13 : 15,
          fontWeight: "700",
          textAlign: "center",
        },
        body: {
          color: colors.muted,
          fontSize: 11,
          textAlign: "center",
          marginTop: 4,
          maxWidth: 280,
        },
        cta: {
          marginTop: size === "banner" ? 4 : 10,
          backgroundColor: "#1A73E8",
          paddingHorizontal: 14,
          paddingVertical: size === "banner" ? 4 : 8,
          borderRadius: 4,
        },
        ctaText: {
          color: "#FFFFFF",
          fontSize: 12,
          fontWeight: "700",
        },
        foot: {
          position: "absolute",
          bottom: 4,
          right: 6,
          color: mode === "light" ? "#9AA0A6" : "#5F6368",
          fontSize: 8,
        },
      }),
    [colors, mode, h, size]
  );

  const body =
    size === "banner"
      ? null
      : "Placeholder only — swap for react-native-google-mobile-ads when unit IDs are live.";

  return (
    <Pressable
      style={styles.wrap}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`AdMob test placeholder ${slotId}`}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Test Ad</Text>
      </View>
      <Text style={styles.advertiser}>Advertisement</Text>
      <Text style={styles.headline} numberOfLines={size === "banner" ? 1 : 2}>
        JRTV Studios · AdMob slot
      </Text>
      {body ? (
        <Text style={styles.body} numberOfLines={2}>
          {body}
        </Text>
      ) : null}
      <View style={styles.cta}>
        <Text style={styles.ctaText}>Install</Text>
      </View>
      <Text style={styles.foot} numberOfLines={1}>
        {unitId ? unitId.replace(/^ca-app-pub-/, "…") : slotId}
      </Text>
    </Pressable>
  );
}

export function adSizeForSlot(slotId: AdSlotId): AdMobPlaceholderSize {
  if (slotId === "discover_after_ranked") return "largeBanner";
  if (slotId === "discover_after_picks") return "mediumRectangle";
  return "banner";
}
