import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  message: string;
  onRetry?: () => void;
};

export function ErrorBanner({ message, onRetry }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          backgroundColor: colors.surface,
          borderColor: colors.danger,
          borderWidth: 1,
          borderRadius: 12,
          padding: 12,
          gap: 8,
          marginBottom: 8,
        },
        message: {
          color: colors.text,
          fontSize: 13,
          lineHeight: 18,
        },
        retry: {
          alignSelf: "flex-start",
        },
        retryText: {
          color: colors.accent,
          fontWeight: "700",
          fontSize: 13,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.wrap}>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable onPress={onRetry} style={styles.retry} accessibilityRole="button">
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
