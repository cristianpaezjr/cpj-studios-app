import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryChips } from "@/src/components/CategoryChips";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { ScreenHeader } from "@/src/components/ScreenHeader";
import { TitleCard } from "@/src/components/TitleCard";
import {
  CONTENT_CATEGORIES,
  filterTitles,
  type ContentCategory,
} from "@/src/catalog/filters";
import { fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache } from "@/src/catalog/cache";
import { formatResumeLabel, resumeHref } from "@/src/library/continue";
import { withPreviewTitles } from "@/src/library/placeholders";
import {
  getAllProgress,
  getBookmarks,
  toggleBookmark,
} from "@/src/library/storage";
import type { ResumePointer, Title } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

async function loadCatalog(): Promise<Title[]> {
  try {
    return await fetchTitles();
  } catch {
    return (await loadTitlesCache()) ?? [];
  }
}

export default function BookmarksScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg },
        headerPad: { paddingHorizontal: 16 },
        chipsWrap: {
          paddingHorizontal: 16,
          paddingBottom: 10,
        },
        content: { paddingHorizontal: 16, paddingBottom: 120 },
        list: { gap: 10 },
      }),
    [colors]
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<Title[]>([]);
  const [progressById, setProgressById] = useState<
    Record<string, ResumePointer>
  >({});
  const [category, setCategory] = useState<ContentCategory>("All");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ids, all, progress] = await Promise.all([
        getBookmarks(),
        loadCatalog(),
        getAllProgress(),
      ]);
      const byId = new Map(all.map((t) => [t.id, t]));
      setProgressById(progress);
      setSaved(
        ids.flatMap((id) => {
          const title = byId.get(id);
          return title ? [title] : [];
        })
      );
    } catch (e) {
      setSaved([]);
      setError(e instanceof Error ? e.message : "Could not load bookmarks");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  const filtered = useMemo(
    () => filterTitles(saved, category),
    [saved, category]
  );

  const previewType =
    category === "Video"
      ? "video"
      : category === "Books"
        ? "book"
        : category === "Comics"
          ? "comic"
          : "all";

  const display = useMemo(
    () => withPreviewTitles(filtered, 12, previewType),
    [filtered, previewType]
  );

  const realCount = filtered.length;

  const removeBookmark = async (titleId: string) => {
    try {
      await toggleBookmark(titleId);
      setSaved((prev) => prev.filter((t) => t.id !== titleId));
    } catch {
      // keep list as-is if storage write fails
    }
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.headerPad}>
        <ScreenHeader
          title="Bookmark"
          subtitle="Titles you saved for later. Tap a row to open; tap the bookmark to remove."
        />
      </View>
      <View style={styles.chipsWrap}>
        <CategoryChips
          categories={CONTENT_CATEGORIES}
          selected={category}
          onSelect={(next) => {
            if ((CONTENT_CATEGORIES as readonly string[]).includes(next)) {
              setCategory(next as ContentCategory);
            }
          }}
        />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading ? (
          <ActivityIndicator color={colors.accent} />
        ) : (
          <View style={styles.list}>
            {realCount === 0 ? (
              <EmptyState
                centered
                icon="bookmark-outline"
                title={
                  saved.length === 0
                    ? "No bookmarks yet"
                    : "Nothing in this category"
                }
                message={
                  saved.length === 0
                    ? "Tap the bookmark on a title page to pin it here."
                    : "Try another chip, or save a few more titles from Discover."
                }
                ctaLabel="Browse Discover"
                onCta={() => router.push("/")}
              />
            ) : null}
            {display.map((title, index) => {
              const preview = index >= realCount;
              const resume = progressById[title.id];
              return (
                <TitleCard
                  key={title.id}
                  title={title}
                  trailing={
                    preview
                      ? "Preview"
                      : resume
                        ? formatResumeLabel(resume)
                        : "Saved offline"
                  }
                  trailingNode={
                    preview ? undefined : (
                      <Ionicons
                        name="bookmark"
                        size={22}
                        color={colors.accent}
                      />
                    )
                  }
                  trailingAccessibilityLabel={`Remove ${title.title} from bookmarks`}
                  onTrailingPress={
                    preview ? undefined : () => void removeBookmark(title.id)
                  }
                  onPress={() => {
                    if (preview) return;
                    if (resume) {
                      router.push(resumeHref(resume));
                      return;
                    }
                    router.push(`/title/${title.id}`);
                  }}
                />
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
