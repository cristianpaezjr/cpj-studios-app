import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChapterAccordionRow } from "@/src/components/ChapterAccordionRow";
import { EpisodeRow } from "@/src/components/EpisodeRow";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { trackContentOpen } from "@/src/analytics/track";
import { TitleCard } from "@/src/components/TitleCard";
import { sortOthersLike } from "@/src/catalog/filters";
import {
  fetchChapters,
  fetchEpisodes,
  fetchPopularTitles,
  fetchTitle,
  fetchTitles,
} from "@/src/catalog/queries";
import {
  addRecent,
  getBookmarks,
  getProgress,
  toggleBookmark,
} from "@/src/library/storage";
import { gateTitleOpen } from "@/src/monetization/accessGate";
import type { Chapter, Episode, Title } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

const RELATED_LIMIT = 8;

type DetailTab = "episodes" | "popular";

/** Fallback when analytics RPC has no data yet. */
function relatedPopularFallback(current: Title, catalog: Title[]): Title[] {
  const others = catalog.filter((t) => t.id !== current.id);
  const sameType = others.filter((t) => t.type === current.type);
  const pool = sameType.length ? sameType : others;
  return sortOthersLike(pool).slice(0, RELATED_LIMIT);
}

function preferSameType(current: Title, list: Title[]): Title[] {
  const sameType = list.filter((t) => t.type === current.type);
  return (sameType.length ? sameType : list).slice(0, RELATED_LIMIT);
}

export default function TitleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
        back: { alignSelf: "flex-start", marginBottom: 8 },
        backText: { color: colors.accent, fontWeight: "700" },
        content: { paddingBottom: 40, gap: 10 },
        cover: {
          width: "100%",
          height: 220,
          borderRadius: 16,
          backgroundColor: colors.surface,
        },
        titleRow: {
          flexDirection: "row",
          alignItems: "flex-start",
          gap: 10,
        },
        title: {
          flex: 1,
          color: colors.text,
          fontSize: 26,
          fontWeight: "700",
          letterSpacing: -0.5,
        },
        bookmarkHit: {
          paddingTop: 4,
          paddingHorizontal: 4,
        },
        meta: { color: colors.muted, textTransform: "capitalize" },
        blurb: { color: colors.text, lineHeight: 20, fontSize: 14 },
        tabBar: {
          flexDirection: "row",
          marginTop: 8,
          borderBottomWidth: 1,
          borderBottomColor: colors.line,
        },
        tab: {
          flex: 1,
          alignItems: "center",
          paddingVertical: 12,
          borderBottomWidth: 2,
          borderBottomColor: "transparent",
        },
        tabOn: {
          borderBottomColor: colors.accent,
        },
        tabLabel: {
          color: colors.muted,
          fontSize: 13,
          fontWeight: "700",
          textAlign: "center",
        },
        tabLabelOn: {
          color: colors.text,
        },
        list: { gap: 8, paddingTop: 4 },
        empty: {
          color: colors.muted,
          fontSize: 13,
          lineHeight: 18,
          paddingVertical: 12,
        },
      }),
    [colors]
  );
  const [title, setTitle] = useState<Title | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [popular, setPopular] = useState<Title[]>([]);
  const [tab, setTab] = useState<DetailTab>("episodes");
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(
    null
  );
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setTab("episodes");
    try {
      const [next, catalog, fromAnalytics] = await Promise.all([
        fetchTitle(id),
        fetchTitles().catch(() => [] as Title[]),
        fetchPopularTitles({ limit: RELATED_LIMIT + 4, excludeId: id }).catch(
          () => [] as Title[]
        ),
      ]);
      if (!next) {
        setError("Title not found");
        setTitle(null);
        setPopular([]);
        return;
      }
      setTitle(next);
      trackContentOpen({ event: "title_open", titleId: next.id });
      const popularList =
        fromAnalytics.length > 0
          ? preferSameType(next, fromAnalytics)
          : relatedPopularFallback(next, catalog);
      setPopular(popularList);
      const progress = await getProgress(next.id);
      await addRecent(next.id, progress);
      const bookmarks = await getBookmarks();
      setBookmarked(bookmarks.includes(next.id));
      if (next.type === "video") {
        setEpisodes(await fetchEpisodes(next.id));
        setChapters([]);
      } else {
        setChapters(await fetchChapters(next.id));
        setEpisodes([]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load title");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const episodesLabel = title?.type === "video" ? "Episodes" : "Chapters";

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      <ScrollView contentContainerStyle={styles.content}>
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading ? <ActivityIndicator color={colors.accent} /> : null}
        {title ? (
          <>
            <Image source={{ uri: title.cover_url }} style={styles.cover} />
            <View style={styles.titleRow}>
              <Text style={styles.title}>{title.title}</Text>
              <Pressable
                style={styles.bookmarkHit}
                onPress={async () => {
                  const on = await toggleBookmark(title.id);
                  setBookmarked(on);
                }}
                accessibilityRole="button"
                accessibilityLabel={
                  bookmarked ? "Remove bookmark" : "Add bookmark"
                }
                accessibilityState={{ selected: bookmarked }}
                hitSlop={8}
              >
                <Ionicons
                  name={bookmarked ? "bookmark" : "bookmark-outline"}
                  size={24}
                  color={colors.accent}
                />
              </Pressable>
            </View>
            <Text style={styles.meta}>
              {title.type}
              {title.tags.length ? ` · ${title.tags.join(" · ")}` : ""}
            </Text>
            <Text style={styles.blurb}>{title.blurb}</Text>

            <View style={styles.tabBar}>
              <Pressable
                style={[styles.tab, tab === "episodes" && styles.tabOn]}
                onPress={() => setTab("episodes")}
                accessibilityRole="tab"
                accessibilityState={{ selected: tab === "episodes" }}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    tab === "episodes" && styles.tabLabelOn,
                  ]}
                >
                  {episodesLabel}
                </Text>
              </Pressable>
              <Pressable
                style={[styles.tab, tab === "popular" && styles.tabOn]}
                onPress={() => setTab("popular")}
                accessibilityRole="tab"
                accessibilityState={{ selected: tab === "popular" }}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    tab === "popular" && styles.tabLabelOn,
                  ]}
                  numberOfLines={1}
                >
                  What's Popular
                </Text>
              </Pressable>
            </View>

            {tab === "episodes" ? (
              <View style={styles.list}>
                {episodes.map((ep) => (
                  <EpisodeRow
                    key={ep.id}
                    label={`${ep.number}. ${ep.name}`}
                    meta={ep.source === "youtube" ? "YouTube" : "Studio hosted"}
                    onPress={() => {
                      void (async () => {
                        const ok = await gateTitleOpen(title);
                        if (ok) router.push(`/watch/${ep.id}`);
                      })();
                    }}
                  />
                ))}
                {chapters.map((ch) =>
                  title.type === "comic" ? (
                    <EpisodeRow
                      key={ch.id}
                      label={`${ch.number}. ${ch.name}`}
                      meta="Vertical comic"
                      onPress={() => {
                        void (async () => {
                          const ok = await gateTitleOpen(title);
                          if (ok) router.push(`/read/comic/${ch.id}`);
                        })();
                      }}
                    />
                  ) : (
                    <ChapterAccordionRow
                      key={ch.id}
                      chapter={ch}
                      expanded={expandedChapterId === ch.id}
                      onToggle={() =>
                        setExpandedChapterId((cur) =>
                          cur === ch.id ? null : ch.id
                        )
                      }
                      onSelectPage={(pageIndex) => {
                        void (async () => {
                          const ok = await gateTitleOpen(title);
                          if (ok) {
                            router.push(
                              `/read/book/${ch.id}?page=${pageIndex + 1}`
                            );
                          }
                        })();
                      }}
                    />
                  )
                )}
                {episodes.length === 0 && chapters.length === 0 ? (
                  <Text style={styles.empty}>
                    No episodes or chapters published for this title yet.
                  </Text>
                ) : null}
              </View>
            ) : (
              <View style={styles.list}>
                <Text style={styles.empty}>
                  Ranked by opens in the last 7 days (title, episode, and
                  chapter views).
                </Text>
                {popular.map((item) => (
                  <TitleCard
                    key={item.id}
                    title={item}
                    onPress={() => router.push(`/title/${item.id}`)}
                  />
                ))}
                {popular.length === 0 ? (
                  <Text style={styles.empty}>
                    Open a few more titles — What’s Popular fills from real
                    views.
                  </Text>
                ) : null}
              </View>
            )}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}
