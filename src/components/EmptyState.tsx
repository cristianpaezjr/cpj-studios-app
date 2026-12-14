import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  title: string;
  message?: string;
  ctaLabel?: string;
  onCta?: () => void;
};

export function EmptyState({ title, message, ctaLabel, onCta }: Props) {
  return (
    <View style={styles.wrap}>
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

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: 32,
    alignItems: "flex-start",
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  message: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  cta: {
    marginTop: 8,
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  ctaLabel: {
    color: colors.onAccent,
    fontWeight: "700",
    fontSize: 13,
  },
});
