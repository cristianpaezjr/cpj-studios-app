import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/src/theme/ThemeContext";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { ScreenHeader } from "@/src/components/ScreenHeader";
import { TitleCard } from "@/src/components/TitleCard";
import { fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache } from "@/src/catalog/cache";
import { withPreviewTitles } from "@/src/library/placeholders";
import { getRecents } from "@/src/library/storage";
import { formatRelativeTime } from "@/src/library/time";
import type { RecentEntry, Title } from "@/src/types/content";

type Row = { recent: RecentEntry; title: Title; preview?: boolean };

async function loadCatalog(): Promise<Title[]> {
  try {
    return await fetchTitles();
  } catch {
    return (await loadTitlesCache()) ?? [];
  }
}

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
        content: { paddingBottom: 120 },
        list: { gap: 10 },
      }),
    [colors]
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [recents, titles] = await Promise.all([
        getRecents(),
        loadCatalog(),
      ]);
      const byId = new Map(titles.map((t) => [t.id, t]));
      const real: Row[] = recents.flatMap((recent) => {
        const title = byId.get(recent.titleId);
        return title ? [{ recent, title }] : [];
      });
      const padded = withPreviewTitles(real.map((r) => r.title));
      setRows(
        padded.map((title, index) => {
          if (index < real.length) return real[index]!;
          return {
            title,
            preview: true,
            recent: {
              titleId: title.id,
              openedAt: new Date(0).toISOString(),
              resume: null,
            },
          };
        })
      );
    } catch (e) {
      setRows(
        withPreviewTitles([]).map((title) => ({
          title,
          preview: true,
          recent: {
            titleId: title.id,
            openedAt: new Date(0).toISOString(),
            resume: null,
          },
        }))
      );
      setError(e instanceof Error ? e.message : "Could not load library");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <ScreenHeader
        title="Library"
        subtitle="Everything you've opened recently — tap to resume."
      />
      <ScrollView contentContainerStyle={styles.content}>
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        {loading ? (
          <ActivityIndicator color={colors.accent} />
        ) : (
          <View style={styles.list}>
            {rows.every((r) => r.preview) ? (
              <EmptyState
                centered
                icon="time-outline"
                title="Your shelf is waiting"
                message="Open anything from Discover — it’ll show up here so you can jump back in."
                ctaLabel="Browse Discover"
                onCta={() => router.push("/")}
              />
            ) : null}
            {rows.map(({ recent, title, preview }) => (
              <TitleCard
                key={`${title.id}-${recent.openedAt}`}
                title={title}
                trailing={
                  preview
                    ? "Preview"
                    : recent.resume
                      ? `Resume · ${formatRelativeTime(recent.openedAt)}`
                      : formatRelativeTime(recent.openedAt)
                }
                onPress={() => {
                  if (preview) return;
                  const resume = recent.resume;
                  if (resume?.kind === "video") {
                    router.push(`/watch/${resume.episodeId}`);
                    return;
                  }
                  if (resume?.kind === "comic") {
                    router.push(`/read/comic/${resume.chapterId}`);
                    return;
                  }
                  if (resume?.kind === "book") {
                    router.push(`/read/book/${resume.chapterId}`);
                    return;
                  }
                  router.push(`/title/${title.id}`);
                }}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
