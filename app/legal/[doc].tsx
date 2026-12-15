import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  LEGAL_DOCS,
  type LegalDocId,
} from "@/src/legal/documents";
import { useTheme } from "@/src/theme/ThemeContext";

function isLegalDocId(value: string): value is LegalDocId {
  return value === "privacy" || value === "terms" || value === "refund";
}

export default function LegalDocScreen() {
  const { doc } = useLocalSearchParams<{ doc: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const id = typeof doc === "string" && isLegalDocId(doc) ? doc : null;
  const legal = id ? LEGAL_DOCS[id] : null;

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <Pressable onPress={() => router.back()} style={styles.back} hitSlop={10}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      {!legal ? (
        <Text style={styles.missing}>Document not found.</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{legal.title}</Text>
          <Text style={styles.updated}>Last updated {legal.updated}</Text>
          <Text style={styles.banner}>
            Applies to the JRTV mobile app. Please have legal counsel review
            before store submission.
          </Text>
          {legal.sections.map((section) => (
            <View key={section.heading} style={styles.block}>
              <Text style={styles.heading}>{section.heading}</Text>
              <Text style={styles.body}>{section.body}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: 16,
    },
    back: { alignSelf: "flex-start", marginBottom: 10 },
    backText: { color: colors.accent, fontWeight: "700", fontSize: 15 },
    content: { paddingBottom: 48, gap: 14 },
    title: {
      color: colors.text,
      fontSize: 26,
      fontWeight: "800",
      letterSpacing: -0.4,
    },
    updated: { color: colors.muted, fontSize: 12 },
    banner: {
      color: colors.muted,
      fontSize: 12,
      lineHeight: 17,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 10,
      padding: 10,
    },
    block: { gap: 6 },
    heading: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
    },
    body: {
      color: colors.text,
      fontSize: 14,
      lineHeight: 21,
      opacity: 0.92,
    },
    missing: { color: colors.muted, marginTop: 20 },
  });
}
