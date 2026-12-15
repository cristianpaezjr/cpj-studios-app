import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  title: string;
  subtitle?: string;
};

export function ScreenHeader({ title, subtitle }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: { marginBottom: 14 },
        title: {
          color: colors.text,
          fontSize: 24,
          fontWeight: "800",
          letterSpacing: -0.4,
        },
        subtitle: {
          color: colors.muted,
          marginTop: 4,
          fontSize: 13,
          lineHeight: 18,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}
