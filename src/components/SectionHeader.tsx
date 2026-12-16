import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: string;
  onPress?: () => void;
  /** Text action on the right (e.g. Clear) — wins over chevron. */
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeader({
  title,
  onPress,
  actionLabel,
  onAction,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        },
        title: {
          color: colors.text,
          fontSize: 16,
          fontWeight: "700",
          letterSpacing: -0.2,
          flexShrink: 1,
        },
        action: {
          color: colors.muted,
          fontSize: 13,
          fontWeight: "600",
          paddingVertical: 4,
          paddingHorizontal: 4,
        },
        spacer: { width: 18 },
      }),
    [colors]
  );

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        style={{ flex: 1 }}
      >
        <Text style={styles.title}>{title}</Text>
      </Pressable>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} hitSlop={8} accessibilityRole="button">
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : onPress ? (
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      ) : (
        <View style={styles.spacer} />
      )}
    </View>
  );
}
