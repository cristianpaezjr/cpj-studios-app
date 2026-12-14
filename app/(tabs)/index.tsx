import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryChips } from "@/src/components/CategoryChips";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { PickTile } from "@/src/components/PickTile";
import { RankModePills } from "@/src/components/RankModePills";
import { RankedCoverCard } from "@/src/components/RankedCoverCard";
import { SectionHeader } from "@/src/components/SectionHeader";
import {
  filterTitles,
  placeholderDelta,
  placeholderPickNote,
  rankTitles,
  type DiscoverCategory,
  type DiscoverRankMode,
} from "@/src/catalog/filters";
import { fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache, saveTitlesCache } from "@/src/catalog/cache";
import type { Title } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

const RANKED_COUNT = 8;
const PICK_COUNT = 6;

function splitLists(ranked: Title[]) {
  const rankedSlice = ranked.slice(0, RANKED_COUNT);
  const pickStart = Math.min(3, ranked.length);
  let picks = ranked.slice(pickStart, pickStart + PICK_COUNT);
  if (picks.length < Math.min(PICK_COUNT, ranked.length)) {
    const ids = new Set(picks.map((t) => t.id));
    for (const title of ranked) {
      if (picks.length >= PICK_COUNT) break;
      if (!ids.has(title.id)) {
        picks = [...picks, title];
        ids.add(title.id);
      }
    }
  }
  if (picks.length === 0) picks = rankedSlice.slice(0, Math.min(3, rankedSlice.length));
  return { rankedSlice, picks };
}

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [titles, setTitles] = useState<Title[]>([]);
  const [category, setCategory] = useState<DiscoverCategory>("All");
  const [rankMode, setRankMode] = useState<DiscoverRankMode>("trending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTitles();
      setTitles(data);
      await saveTitlesCache(data);
    } catch (e) {
      const cached = await loadTitlesCache();
      if (cached?.length) {
        setTitles(cached);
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

  const ranked = useMemo(() => {
    const filtered = filterTitles(titles, category);
    return rankTitles(filtered, rankMode);
  }, [titles, category, rankMode]);

  const { rankedSlice, picks } = useMemo(() => splitLists(ranked), [ranked]);

  const openTitle = (id: string) => router.push(`/title/${id}`);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 4 }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>CPJ Studios</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search"
          hitSlop={10}
          disabled
          style={styles.searchHit}
        >
          <Ionicons name="search" size={22} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.chipsWrap}>
        <CategoryChips selected={category} onSelect={setCategory} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={load}
            tintColor={colors.accent}
          />
        }
      >
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading && !titles.length ? (
          <ActivityIndicator color={colors.accent} style={{ marginTop: 24 }} />
        ) : null}

        {ranked.length === 0 && !loading ? (
          <EmptyState
            title="Nothing here yet"
            message="Try another category or pull to refresh."
          />
        ) : (
          <>
            <SectionHeader title="Trending & Popular Series" />
            <RankModePills selected={rankMode} onSelect={setRankMode} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.rankRow}
            >
              {rankedSlice.map((title, index) => {
                const delta = placeholderDelta(title.id, index + 1);
                return (
                  <RankedCoverCard
                    key={title.id}
                    title={title}
                    rank={index + 1}
                    deltaLabel={delta.label}
                    deltaUp={delta.kind === "up"}
                    onPress={() => openTitle(title.id)}
                  />
                );
              })}
            </ScrollView>

            <View style={styles.picksBlock}>
              <SectionHeader title="Top Picks for You" />
              <View style={styles.pickGrid}>
                {picks.map((title, index) => {
                  const meta = placeholderPickNote(title, index);
                  return (
                    <PickTile
                      key={`${title.id}-${index}`}
                      title={title}
                      badge={meta.badge}
                      note={meta.note}
                      onPress={() => openTitle(title.id)}
                    />
                  );
                })}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  brand: {
    color: colors.accent,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  searchHit: {
    padding: 4,
    opacity: 0.85,
  },
  chipsWrap: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 120,
  },
  rankRow: {
    gap: 10,
    paddingRight: 8,
    marginBottom: 22,
  },
  picksBlock: {
    marginTop: 4,
  },
  pickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
