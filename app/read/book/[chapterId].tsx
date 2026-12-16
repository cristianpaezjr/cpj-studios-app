import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookFoldPager } from "@/src/components/BookFoldPager";
import { BookPageBody } from "@/src/components/BookPageBody";
import { ChapterOpener } from "@/src/components/ChapterOpener";
import { ChapterPickerSheet } from "@/src/components/ChapterPickerSheet";
import { trackContentOpen } from "@/src/analytics/track";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { chapterPageCount } from "@/src/catalog/chapterPages";
import { fetchChapter, fetchChapters, fetchTitle } from "@/src/catalog/queries";
import {
  cacheChapter,
  loadCachedChapter,
} from "@/src/library/chapterCache";
import { getProgress, setProgress } from "@/src/library/storage";
import type { Chapter } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

const CHROME_MS = 220;

type BookPage = {
  text?: string;
  imageUrl?: string;
};

function buildBookPages(chapter: Chapter): BookPage[] {
  const texts = chapter.page_text ?? [];
  const urls = (chapter.page_urls ?? []).map((u) => u.trim()).filter(Boolean);
  const count = Math.max(texts.length, urls.length);
  if (count === 0) return [];

  if (texts.length > 0) {
    return Array.from({ length: Math.max(texts.length, urls.length) }, (_, i) => ({
      text: texts[i]?.trim() ? texts[i] : undefined,
      imageUrl: urls[i] || undefined,
    })).filter((p) => p.text || p.imageUrl);
  }

  return urls.map((url) => ({ imageUrl: url }));
}

function parsePageParam(raw: string | string[] | undefined): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n) || n < 1) return null;
  return n - 1; // URL is 1-based
}

export default function BookReaderScreen() {
  const { chapterId, page: pageParam } = useLocalSearchParams<{
    chapterId: string;
    page?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg },
        chromeWrap: {
          overflow: "hidden",
          paddingHorizontal: 16,
        },
        top: {
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          minHeight: 40,
        },
        backText: { color: colors.text, fontWeight: "700" },
        counterHit: {
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: 999,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
          maxWidth: "70%",
        },
        counter: { color: colors.text, fontSize: 12, fontWeight: "700" },
        counterMuted: { color: colors.muted, fontSize: 12 },
        page: {
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          minHeight: 0,
          minWidth: 0,
          paddingHorizontal: 16,
        },
        scroller: {
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          minHeight: 0,
        },
        pageScroll: {
          flexGrow: 1,
          gap: 16,
          paddingTop: 4,
          paddingBottom: Math.max(insets.bottom, 16) + 48,
        },
        image: {
          width: "100%",
          maxWidth: "100%",
          height: 180,
          borderRadius: 12,
          backgroundColor: colors.surface,
        },
      }),
    [colors, insets.bottom]
  );
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [bookTitle, setBookTitle] = useState<string | undefined>();
  const [coverUrl, setCoverUrl] = useState<string | undefined>();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const pageIndexRef = useRef(0);
  /** Per-page scroll Y so turn overlays remount at the same offset (no jump-to-top flash). */
  const scrollOffsets = useRef(new Map<number, number>());
  const chromeProgress = useSharedValue(1);

  useEffect(() => {
    chromeProgress.value = withTiming(chromeVisible ? 1 : 0, {
      duration: CHROME_MS,
      easing: Easing.out(Easing.cubic),
    });
  }, [chromeVisible, chromeProgress]);

  const chromeStyle = useAnimatedStyle(() => ({
    opacity: chromeProgress.value,
    maxHeight: 56 * chromeProgress.value,
    marginBottom: 8 * chromeProgress.value,
    transform: [{ translateY: (1 - chromeProgress.value) * -12 }],
  }));

  const toggleChrome = () => setChromeVisible((v) => !v);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!chapterId) return;
      setLoading(true);
      setError(null);
      setPageIndex(0);
      pageIndexRef.current = 0;
      try {
        let next: Chapter | null = null;
        try {
          next = await fetchChapter(chapterId);
          // Cache in the background — do not swap chapter state mid-read
          // (local URLs remount images and flash "different" page content).
          if (next) {
            void cacheChapter(next);
          }
        } catch {
          next = await loadCachedChapter(chapterId);
        }
        if (!alive) return;
        if (!next) {
          const offline = await loadCachedChapter(chapterId);
          if (!alive) return;
          if (!offline) {
            setError("Chapter not found");
            return;
          }
          next = offline;
        }
        setChapter(next);
        trackContentOpen({
          event: "chapter_open",
          titleId: next.title_id,
          chapterId: next.id,
        });
        const total = chapterPageCount(next);
        const [progress, all, title] = await Promise.all([
          getProgress(next.title_id),
          fetchChapters(next.title_id).catch(() => [] as Chapter[]),
          fetchTitle(next.title_id).catch(() => null),
        ]);
        if (!alive) return;
        setChapters(all);
        setBookTitle(title?.title);
        setCoverUrl(title?.cover_url);
        const fromQuery = parsePageParam(pageParam);
        let start = 0;
        if (fromQuery != null && fromQuery >= 0 && fromQuery < total) {
          start = fromQuery;
        } else if (
          progress?.kind === "book" &&
          progress.chapterId === next.id &&
          progress.pageIndex < total
        ) {
          start = progress.pageIndex;
        }
        setPageIndex(start);
        pageIndexRef.current = start;
      } catch (e) {
        if (alive) {
          const offline = await loadCachedChapter(chapterId);
          if (offline) {
            setChapter(offline);
            setError(null);
          } else {
            setError(e instanceof Error ? e.message : "Failed to load chapter");
          }
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [chapterId, pageParam]);

  useEffect(() => {
    if (!chapter) return;
    const flush = () => {
      void setProgress(chapter.title_id, {
        kind: "book",
        chapterId: chapter.id,
        pageIndex: pageIndexRef.current,
      });
    };
    const timer = setInterval(flush, 8000);
    return () => {
      clearInterval(timer);
      flush();
    };
  }, [chapter]);

  const pages = chapter ? buildBookPages(chapter) : [];

  const onPageIndexChange = (index: number) => {
    const prev = pageIndexRef.current;
    pageIndexRef.current = index;
    setPageIndex(index);
    // Leave pages parked at top so the next visit / turn never needs a visible snap.
    if (prev !== index) {
      scrollOffsets.current.set(prev, 0);
      if (chapter) {
        void setProgress(chapter.title_id, {
          kind: "book",
          chapterId: chapter.id,
          pageIndex: index,
        });
      }
    }
  };

  const renderPage = (index: number) => {
    if (!chapter) return null;
    const page = pages[index];
    if (!page) return null;
    const offsetY = scrollOffsets.current.get(index) ?? 0;
    return (
      <View key={`book-page-${chapter.id}-${index}`} style={styles.page}>
        <ScrollView
          style={styles.scroller}
          contentContainerStyle={styles.pageScroll}
          contentOffset={{ x: 0, y: offsetY }}
          onScroll={(e) => {
            scrollOffsets.current.set(index, e.nativeEvent.contentOffset.y);
          }}
          showsVerticalScrollIndicator
          bounces
          keyboardShouldPersistTaps="handled"
          scrollEventThrottle={16}
          nestedScrollEnabled
        >
          <Pressable
            onPress={toggleChrome}
            accessibilityRole="button"
            accessibilityLabel={
              chromeVisible ? "Hide reader controls" : "Show reader controls"
            }
          >
            <View style={{ gap: 16, width: "100%" }}>
              {index === 0 ? (
                <ChapterOpener
                  chapter={chapter}
                  bookTitle={bookTitle}
                  imageUrl={coverUrl}
                />
              ) : null}
              {page.imageUrl && (!page.text || index % 2 === 1) ? (
                <Image
                  source={{ uri: page.imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : null}
              {page.text ? <BookPageBody text={page.text} /> : null}
              {page.imageUrl && page.text && index % 2 === 0 ? (
                <Image
                  source={{ uri: page.imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : null}
            </View>
          </Pressable>
        </ScrollView>
      </View>
    );
  };

  const chapterLabel = chapter
    ? `${chapter.number}. ${chapter.name}`
    : "Chapters";

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: chromeVisible ? insets.top + 8 : insets.top },
      ]}
    >
      <Stack.Screen
        options={{
          headerShown: false,
          gestureEnabled: false,
          fullScreenGestureEnabled: false,
        }}
      />
      <Animated.View
        style={[styles.chromeWrap, chromeStyle]}
        pointerEvents={chromeVisible ? "auto" : "none"}
      >
        <View style={styles.top}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
          {pages.length ? (
            <Pressable
              style={styles.counterHit}
              onPress={() => {
                setChromeVisible(true);
                setPickerOpen(true);
              }}
              accessibilityRole="button"
              accessibilityLabel="Open chapter and page picker"
              accessibilityHint="Choose a chapter and page to jump to"
            >
              <Text style={styles.counter} numberOfLines={1}>
                {chapterLabel}
              </Text>
              <Text style={styles.counterMuted}>
                · {pageIndex + 1}/{pages.length}
              </Text>
              <Ionicons name="chevron-down" size={14} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>
      </Animated.View>
      {loading ? <ActivityIndicator color={colors.accent} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {chapter && pages.length > 0 ? (
        <BookFoldPager
          pageIndex={pageIndex}
          pageCount={pages.length}
          onPageIndexChange={onPageIndexChange}
          renderPage={renderPage}
        />
      ) : null}

      {chapter ? (
        <ChapterPickerSheet
          visible={pickerOpen}
          chapters={chapters}
          currentChapterId={chapter.id}
          currentPageIndex={pageIndex}
          onClose={() => setPickerOpen(false)}
          onSelectPage={(id, nextPage) => {
            if (id === chapter.id) {
              onPageIndexChange(nextPage);
              return;
            }
            void setProgress(chapter.title_id, {
              kind: "book",
              chapterId: chapter.id,
              pageIndex: pageIndexRef.current,
            });
            router.replace(`/read/book/${id}?page=${nextPage + 1}`);
          }}
        />
      ) : null}
    </View>
  );
}
