import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Text } from "@/src/theme/AppText";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { trackContentOpen } from "@/src/analytics/track";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { fetchChapter } from "@/src/catalog/queries";
import {
  cacheChapter,
  loadCachedChapter,
} from "@/src/library/chapterCache";
import { getProgress, setProgress } from "@/src/library/storage";
import type { Chapter } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

const CHROME_MS = 220;

export default function ComicReaderScreen() {
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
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
        back: {
          alignSelf: "flex-start",
          minHeight: 40,
          justifyContent: "center",
        },
        backText: { color: colors.accent, fontWeight: "700" },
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
      }),
    [colors]
  );
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [initialY, setInitialY] = useState(0);
  const scrollY = useRef(0);
  const chromeProgress = useSharedValue(1);

  useEffect(() => {
    chromeProgress.value = withTiming(chromeVisible ? 1 : 0, {
      duration: CHROME_MS,
      easing: Easing.out(Easing.cubic),
    });
  }, [chromeVisible, chromeProgress]);

  const chromeStyle = useAnimatedStyle(() => ({
    opacity: chromeProgress.value,
    maxHeight: 48 * chromeProgress.value,
    marginBottom: 8 * chromeProgress.value,
    transform: [{ translateY: (1 - chromeProgress.value) * -10 }],
  }));

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!chapterId) return;
      try {
        let next: Chapter | null = null;
        try {
          next = await fetchChapter(chapterId);
          // Cache in background — don't swap URLs mid-read (image remount flash).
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
        const progress = await getProgress(next.title_id);
        if (progress?.kind === "comic" && progress.chapterId === next.id) {
          setInitialY(progress.scrollY);
          scrollY.current = progress.scrollY;
        }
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
  }, [chapterId]);

  useEffect(() => {
    if (!chapter) return;
    const flush = () => {
      void setProgress(chapter.title_id, {
        kind: "comic",
        chapterId: chapter.id,
        scrollY: scrollY.current,
      });
    };
    const timer = setInterval(flush, 5000);
    return () => {
      clearInterval(timer);
      flush();
    };
  }, [chapter]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollY.current = e.nativeEvent.contentOffset.y;
  };

  const toggleChrome = () => setChromeVisible((v) => !v);

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: chromeVisible ? insets.top + 8 : insets.top },
      ]}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <Animated.View
        style={[styles.chromeWrap, chromeStyle]}
        pointerEvents={chromeVisible ? "auto" : "none"}
      >
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      </Animated.View>
      {loading ? <ActivityIndicator color={colors.accent} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {chapter ? (
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentOffset={{ x: 0, y: initialY }}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <Pressable
            onPress={toggleChrome}
            accessibilityRole="button"
            accessibilityLabel={
              chromeVisible ? "Hide reader controls" : "Show reader controls"
            }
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
          </Pressable>
        </ScrollView>
      ) : null}
    </View>
  );
}
