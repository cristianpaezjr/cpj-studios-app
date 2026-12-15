import { useEffect, useMemo, useRef, useState } from "react";
import { Dimensions, FlatList, Image, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Title } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  titles: Title[];
  onPressTitle: (id: string) => void;
};

export function NewContentSlideshow({ titles, onPressTitle }: Props) {
  const { colors } = useTheme();
  const listRef = useRef<FlatList<Title>>(null);
  const widthRef = useRef(Math.max(Dimensions.get("window").width - 32, 1));
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(widthRef.current);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: { marginBottom: 18 },
        slide: {
          // Medium banner (was tall 3:4 poster)
          aspectRatio: 16 / 10,
          borderRadius: 12,
          overflow: "hidden",
          backgroundColor: colors.surface,
        },
        cover: {
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          width: "100%",
          height: "100%",
        },
        scrim: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "38%",
          backgroundColor: "rgba(0,0,0,0.45)",
        },
        badge: {
          position: "absolute",
          top: 12,
          left: 12,
          backgroundColor: colors.accent,
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 4,
        },
        badgeText: {
          color: colors.onAccent,
          fontSize: 10,
          fontWeight: "800",
          letterSpacing: 0.4,
        },
        copy: {
          position: "absolute",
          left: 14,
          right: 56,
          bottom: 10,
          gap: 1,
        },
        title: {
          color: "#F4F4F5",
          fontSize: 18,
          fontWeight: "800",
          letterSpacing: -0.3,
        },
        meta: {
          color: "rgba(244,244,245,0.8)",
          fontSize: 12,
          textTransform: "capitalize",
        },
        dots: {
          position: "absolute",
          right: 14,
          bottom: 16,
          flexDirection: "row",
          gap: 5,
          alignItems: "center",
        },
        dot: {
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.35)",
        },
        dotOn: {
          width: 14,
          backgroundColor: colors.accent,
        },
      }),
    [colors]
  );

  const slides = useMemo(() => {
    const tagged = titles.filter(
      (t) => (t.tags ?? []).includes("new") || t.featured
    );
    const source = tagged.length ? tagged : titles;
    return [...source]
      .sort(
        (a, b) =>
          Date.parse(b.published_at || "") - Date.parse(a.published_at || "")
      )
      .slice(0, 6);
  }, [titles]);

  const slideKey = slides.map((s) => s.id).join("|");

  useEffect(() => {
    indexRef.current = 0;
    setIndex(0);
    try {
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
    } catch {
      // ignore
    }
  }, [slideKey]);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      const w = widthRef.current;
      if (w < 8) return;
      const next = (indexRef.current + 1) % slides.length;
      indexRef.current = next;
      setIndex(next);
      try {
        listRef.current?.scrollToOffset({
          offset: next * w,
          animated: true,
        });
      } catch {
        // ignore autoplay scroll failures
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const onViewableItemsChanged = useRef(
    (info: { viewableItems: Array<{ index?: number | null }> }) => {
      const first = info.viewableItems[0];
      if (first?.index != null) {
        indexRef.current = first.index;
        setIndex(first.index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 60,
  }).current;

  if (!slides.length) return null;

  return (
    <View
      style={styles.wrap}
      onLayout={(e) => {
        const next = Math.max(e.nativeEvent.layout.width, 1);
        widthRef.current = next;
        setWidth(next);
      }}
    >
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        onScrollToIndexFailed={() => undefined}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onPressTitle(item.id)}
            style={[styles.slide, { width }]}
            accessibilityRole="button"
            accessibilityLabel={`New: ${item.title}`}
          >
            <Image source={{ uri: item.cover_url }} style={styles.cover} />
            <View style={styles.scrim} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>NEW</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.meta} numberOfLines={1}>
                {item.type}
                {(item.tags ?? [])[0] ? ` · ${(item.tags ?? [])[0]}` : ""}
              </Text>
            </View>
          </Pressable>
        )}
      />
      {slides.length > 1 ? (
        <View style={styles.dots} pointerEvents="none">
          {slides.map((slide, i) => (
            <View
              key={slide.id}
              style={[styles.dot, i === index && styles.dotOn]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
