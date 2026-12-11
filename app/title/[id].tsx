import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EpisodeRow } from "@/src/components/EpisodeRow";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import {
  fetchChapters,
  fetchEpisodes,
  fetchTitle,
} from "@/src/catalog/queries";
import {
  addRecent,
  getBookmarks,
  getProgress,
  toggleBookmark,
} from "@/src/library/storage";
import type { Chapter, Episode, Title } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

export default function TitleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState<Title | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const next = await fetchTitle(id);
      if (!next) {
        setError("Title not found");
        setTitle(null);
        return;
      }
      setTitle(next);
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
    load();
  }, [load]);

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
            <Text style={styles.title}>{title.title}</Text>
            <Text style={styles.meta}>
              {title.type}
              {title.tags.length ? ` · ${title.tags.join(" · ")}` : ""}
            </Text>
            <Text style={styles.blurb}>{title.blurb}</Text>
            <Pressable
              style={styles.bookmark}
              onPress={async () => {
                const on = await toggleBookmark(title.id);
                setBookmarked(on);
              }}
            >
              <Text style={styles.bookmarkText}>
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </Text>
            </Pressable>
            <Text style={styles.section}>
              {title.type === "video" ? "Episodes" : "Chapters"}
            </Text>
            <View style={styles.list}>
              {episodes.map((ep) => (
                <EpisodeRow
                  key={ep.id}
                  label={`${ep.number}. ${ep.name}`}
                  meta={ep.source === "youtube" ? "YouTube" : "Studio hosted"}
                  onPress={() => router.push(`/watch/${ep.id}`)}
                />
              ))}
              {chapters.map((ch) => (
                <EpisodeRow
                  key={ch.id}
                  label={`${ch.number}. ${ch.name}`}
                  meta={title.type === "comic" ? "Vertical comic" : "Book pages"}
                  onPress={() =>
                    router.push(
                      title.type === "comic"
                        ? `/read/comic/${ch.id}`
                        : `/read/book/${ch.id}`
                    )
                  }
                />
              ))}
            </View>
          </>
        ) : null}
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
  back: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  backText: {
    color: colors.accent,
    fontWeight: "700",
  },
  content: {
    paddingBottom: 40,
    gap: 10,
  },
  cover: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  meta: {
    color: colors.muted,
    textTransform: "capitalize",
  },
  blurb: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
  bookmark: {
    alignSelf: "flex-start",
    borderColor: colors.accent,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  bookmarkText: {
    color: colors.accent,
    fontWeight: "700",
  },
  section: {
    color: colors.muted,
    marginTop: 8,
    fontSize: 13,
  },
  list: {
    gap: 8,
  },
});
