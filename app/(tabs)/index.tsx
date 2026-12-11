import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryChips } from "@/src/components/CategoryChips";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { TitleCard } from "@/src/components/TitleCard";
import { filterTitles, type DiscoverCategory } from "@/src/catalog/filters";
import { fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache, saveTitlesCache } from "@/src/catalog/cache";
import type { Title } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [titles, setTitles] = useState<Title[]>([]);
  const [category, setCategory] = useState<DiscoverCategory>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setFromCache(false);
    try {
      const data = await fetchTitles();
      setTitles(data);
      await saveTitlesCache(data);
    } catch (e) {
      const cached = await loadTitlesCache();
      if (cached?.length) {
        setTitles(cached);
        setFromCache(true);
        setError("Offline — showing saved catalog");
      } else {
        setError(e instanceof Error ? e.message : "Failed to load catalog");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(
    () => filterTitles(titles, category),
    [titles, category]
  );
  const featured =
    filtered.find((t) => t.featured) ?? filtered[0] ?? titles[0] ?? null;

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.brand}>CPJ Studios</Text>
      <CategoryChips selected={category} onSelect={setCategory} />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.accent} />
        }
      >
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading && !titles.length ? (
          <ActivityIndicator color={colors.accent} style={{ marginTop: 24 }} />
        ) : null}
        {featured ? (
          <View style={styles.hero}>
            <Text style={styles.kicker}>{fromCache ? "Cached" : category}</Text>
            <Text style={styles.heroTitle}>{featured.title}</Text>
            <Text style={styles.heroBlurb} numberOfLines={2}>
              {featured.blurb}
            </Text>
          </View>
        ) : null}
        <Text style={styles.section}>In this category</Text>
        {filtered.length === 0 && !loading ? (
          <EmptyState
            title="Nothing here yet"
            message="Try another category or pull to refresh."
          />
        ) : (
          <View style={styles.list}>
            {filtered.map((title) => (
              <TitleCard
                key={title.id}
                title={title}
                trailing={title.type === "video" ? "Watch" : "Read"}
                onPress={() => router.push(`/title/${title.id}`)}
              />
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
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  content: {
    paddingTop: 12,
    paddingBottom: 120,
    gap: 12,
  },
  hero: {
    minHeight: 140,
    borderRadius: 16,
    padding: 18,
    justifyContent: "flex-end",
    backgroundColor: "#1B2030",
  },
  kicker: {
    color: colors.accent,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.4,
  },
  heroBlurb: {
    color: colors.muted,
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18,
  },
  section: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 4,
  },
  list: {
    gap: 10,
  },
});
