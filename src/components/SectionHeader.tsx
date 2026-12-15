import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: string;
  onPress?: () => void;
};

export function SectionHeader({ title, onPress }: Props) {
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
        },
        spacer: { width: 18 },
      }),
    [colors]
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={styles.row}
      accessibilityRole={onPress ? "button" : undefined}
    >
      <Text style={styles.title}>{title}</Text>
      {onPress ? (
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      ) : (
        <View style={styles.spacer} />
      )}
    </Pressable>
  );
}
