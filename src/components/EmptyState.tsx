import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: string;
  message?: string;
  ctaLabel?: string;
  onCta?: () => void;
  /** Optional Ionicons name, e.g. "bookmark-outline" */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Centered layout for full-list empties */
  centered?: boolean;
};

export function EmptyState({
  title,
  message,
  ctaLabel,
  onCta,
  icon,
  centered,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          paddingVertical: centered ? 48 : 28,
          paddingHorizontal: centered ? 8 : 0,
          alignItems: centered ? "center" : "flex-start",
          gap: 10,
        },
        iconWrap: {
          width: 52,
          height: 52,
          borderRadius: 16,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 4,
        },
        title: {
          color: colors.text,
          fontSize: 17,
          fontWeight: "800",
          textAlign: centered ? "center" : "left",
        },
        message: {
          color: colors.muted,
          fontSize: 14,
          lineHeight: 20,
          maxWidth: 320,
          textAlign: centered ? "center" : "left",
        },
        cta: {
          marginTop: 10,
          backgroundColor: colors.accent,
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 11,
        },
        ctaLabel: {
          color: colors.onAccent,
          fontWeight: "800",
          fontSize: 13,
        },
      }),
    [colors, centered]
  );

  return (
    <View style={styles.wrap}>
      {icon ? (
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={22} color={colors.accent} />
        </View>
      ) : null}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {ctaLabel && onCta ? (
        <Pressable onPress={onCta} style={styles.cta} accessibilityRole="button">
          <Text style={styles.ctaLabel}>{ctaLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
