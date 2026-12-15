import { useMemo } from "react";
import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "@/src/theme/ThemeContext";

export default function NotFoundScreen() {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          backgroundColor: colors.bg,
        },
        title: {
          fontSize: 18,
          fontWeight: "700",
          color: colors.text,
        },
        link: {
          marginTop: 16,
          paddingVertical: 12,
        },
        linkText: {
          fontSize: 14,
          color: colors.accent,
          fontWeight: "700",
        },
      }),
    [colors]
  );

  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <Text style={styles.title}>This screen does not exist.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to Discover</Text>
        </Link>
      </View>
    </>
  );
}
