import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { fetchSocialLinks } from "@/src/catalog/queries";
import type { SocialLink } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

const ICON_COLORS: Record<string, string> = {
  website: colors.accent,
  youtube: "#FF0033",
  instagram: "#DD2A7B",
  threads: "#F3F5F7",
  x: "#E7E9EA",
  bluesky: "#1185FE",
  tiktok: "#25F4EE",
  facebook: "#1877F2",
  snapchat: "#FFFC00",
  pinterest: "#E60023",
  twitch: "#9146FF",
  kick: "#53FC18",
};

export default function SocialsScreen() {
  const insets = useSafeAreaInsets();
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setLinks(await fetchSocialLinks());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load socials");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.brand}>Socials</Text>
      <Text style={styles.sub}>Follow Cristian Paez Jr across platforms.</Text>
      <ScrollView contentContainerStyle={styles.content}>
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading ? <ActivityIndicator color={colors.accent} /> : null}
        {!loading && links.length === 0 ? (
          <EmptyState title="No links yet" message="Seed social_links in Supabase." />
        ) : (
          <View style={styles.grid}>
            {links.map((link) => (
              <Pressable
                key={link.id}
                style={styles.card}
                onPress={() => Linking.openURL(link.url)}
                accessibilityRole="link"
                accessibilityLabel={link.name}
              >
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        ICON_COLORS[link.icon_key] ?? colors.surface,
                    },
                  ]}
                />
                <Text style={styles.name}>{link.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
  },
  brand: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  sub: {
    color: colors.muted,
    marginTop: 4,
    marginBottom: 12,
    fontSize: 13,
    lineHeight: 18,
  },
  content: {
    paddingBottom: 120,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  card: {
    width: "31%",
    minHeight: 88,
    backgroundColor: colors.surface,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 8,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 8,
  },
  name: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
  },
});
