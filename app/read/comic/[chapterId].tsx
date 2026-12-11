import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { fetchChapter } from "@/src/catalog/queries";
import { getProgress, setProgress } from "@/src/library/storage";
import type { Chapter } from "@/src/types/content";
import { colors } from "@/src/theme/colors";

export default function ComicReaderScreen() {
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [initialY, setInitialY] = useState(0);
  const scrollY = useRef(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!chapterId) return;
      try {
        const next = await fetchChapter(chapterId);
        if (!alive) return;
        if (!next) {
          setError("Chapter not found");
          return;
        }
        setChapter(next);
        const progress = await getProgress(next.title_id);
        if (
          progress?.kind === "comic" &&
          progress.chapterId === next.id
        ) {
          setInitialY(progress.scrollY);
          scrollY.current = progress.scrollY;
        }
      } catch (e) {
        if (alive) {
          setError(e instanceof Error ? e.message : "Failed to load chapter");
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [chapterId]);

  useEffect(() => {
    return () => {
      if (chapter) {
        void setProgress(chapter.title_id, {
          kind: "comic",
          chapterId: chapter.id,
          scrollY: scrollY.current,
        });
      }
    };
  }, [chapter]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollY.current = e.nativeEvent.contentOffset.y;
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      {loading ? <ActivityIndicator color={colors.accent} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {chapter ? (
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentOffset={{ x: 0, y: initialY }}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <Text style={styles.title}>{chapter.name}</Text>
          {chapter.page_urls.map((url) => (
            <Image
              key={url}
              source={{ uri: url }}
              style={styles.page}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  back: {
    alignSelf: "flex-start",
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  backText: {
    color: colors.accent,
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  page: {
    width: "100%",
    height: 520,
    backgroundColor: colors.surface,
  },
});
