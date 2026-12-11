import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyState } from "@/src/components/EmptyState";
import { TitleCard } from "@/src/components/TitleCard";
import { fetchTitles } from "@/src/catalog/queries";
import { getRecents } from "@/src/library/storage";
import type { RecentEntry, Title } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Array<{ recent: RecentEntry; title: Title }>>(
    []
  );

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        setLoading(true);
        try {
          const [recents, titles] = await Promise.all([
            getRecents(),
            fetchTitles().catch(() => [] as Title[]),
          ]);
          const byId = new Map(titles.map((t) => [t.id, t]));
          if (!alive) return;
          setRows(
            recents
              .map((recent) => {
                const title = byId.get(recent.titleId);
                return title ? { recent, title } : null;
              })
              .filter(Boolean) as Array<{ recent: RecentEntry; title: Title }>
          );
        } finally {
          if (alive) setLoading(false);
        }
      })();
      return () => {
        alive = false;
      };
    }, [])
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.brand}>Library</Text>
      <Text style={styles.sub}>Recents and in-progress</Text>
      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator color={colors.accent} />
        ) : rows.length === 0 ? (
          <EmptyState
            title="Nothing recent yet"
            message="Open something from Discover and it will show up here."
            ctaLabel="Go to Discover"
            onCta={() => router.push("/")}
          />
        ) : (
          <View style={styles.list}>
            {rows.map(({ recent, title }) => (
              <TitleCard
                key={title.id}
                title={title}
                trailing="Resume"
                onPress={() => {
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
  },
  content: {
    paddingBottom: 120,
  },
  list: {
    gap: 10,
  },
});
