import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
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

const width = Dimensions.get("window").width;

export default function BookReaderScreen() {
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const pageIndexRef = useRef(0);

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
        if (progress?.kind === "book" && progress.chapterId === next.id) {
          setPageIndex(progress.pageIndex);
          pageIndexRef.current = progress.pageIndex;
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
          kind: "book",
          chapterId: chapter.id,
          pageIndex: pageIndexRef.current,
        });
      }
    };
  }, [chapter]);

  const pages =
    chapter && chapter.page_urls.length > 0
      ? chapter.page_urls.map((url) => ({ type: "image" as const, url }))
      : (chapter?.page_text ?? []).map((text) => ({
          type: "text" as const,
          text,
        }));

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    pageIndexRef.current = index;
    setPageIndex(index);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.top}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.counter}>
          {pages.length ? `${pageIndex + 1} / ${pages.length}` : ""}
        </Text>
      </View>
      {loading ? <ActivityIndicator color={colors.accent} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {chapter ? (
        <ScrollView
          horizontal
          pagingEnabled
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentOffset={{ x: pageIndex * width, y: 0 }}
          showsHorizontalScrollIndicator={false}
        >
          {pages.map((page, index) => (
            <View key={index} style={[styles.page, { width }]}>
              {page.type === "image" ? (
                <Image
                  source={{ uri: page.url }}
                  style={styles.image}
                  resizeMode="contain"
                />
              ) : (
                <Text style={styles.text}>{page.text}</Text>
              )}
            </View>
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
  top: {
    paddingHorizontal: 16,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backText: {
    color: colors.accent,
    fontWeight: "700",
  },
  counter: {
    color: colors.muted,
    fontSize: 12,
  },
  page: {
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "80%",
    backgroundColor: colors.surface,
  },
  text: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 28,
  },
});
