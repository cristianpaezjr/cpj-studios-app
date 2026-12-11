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
import { getBookmarks } from "@/src/library/storage";
import type { Title } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

export default function BookmarksScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [titles, setTitles] = useState<Title[]>([]);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        setLoading(true);
        try {
          const [ids, all] = await Promise.all([
            getBookmarks(),
            fetchTitles().catch(() => [] as Title[]),
          ]);
          const byId = new Map(all.map((t) => [t.id, t]));
          if (!alive) return;
          setTitles(ids.map((id) => byId.get(id)).filter(Boolean) as Title[]);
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
      <Text style={styles.brand}>Bookmark</Text>
      <Text style={styles.sub}>Saved for later</Text>
      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator color={colors.accent} />
        ) : titles.length === 0 ? (
          <EmptyState
            title="No bookmarks yet"
            message="Save a title from its detail page."
            ctaLabel="Go to Discover"
            onCta={() => router.push("/")}
          />
        ) : (
          <View style={styles.list}>
            {titles.map((title) => (
              <TitleCard
                key={title.id}
                title={title}
                trailing="Saved"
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
