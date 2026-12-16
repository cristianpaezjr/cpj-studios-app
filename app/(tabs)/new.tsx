import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BrandLoader } from "@/src/components/BrandLoader";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { SectionHeader } from "@/src/components/SectionHeader";
import { TitleRail } from "@/src/components/TitleRail";
import { pickNewForYou } from "@/src/catalog/newForYou";
import { fetchLatestItems, fetchTitles, type LatestItem } from "@/src/catalog/queries";
import { loadTitlesCache } from "@/src/catalog/cache";
import type { Title } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

export default function NewScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
        brand: { color: colors.text, fontSize: 22, fontWeight: "700" },
        sub: {
          color: colors.muted,
          marginTop: 4,
          marginBottom: 12,
          fontSize: 13,
        },
        content: { paddingBottom: 120 },
        railBlock: { marginBottom: 16 },
        list: { gap: 10 },
        row: {
          backgroundColor: colors.surface,
          borderRadius: 12,
          padding: 12,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        },
        title: { color: colors.text, fontWeight: "600", fontSize: 14 },
        meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
        chip: { color: colors.accent, fontSize: 11, fontWeight: "700" },
      }),
    [colors]
  );
  const [items, setItems] = useState<LatestItem[]>([]);
  const [newForYou, setNewForYou] = useState<Title[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [latest, titles] = await Promise.all([
        fetchLatestItems(),
        fetchTitles().catch(async () => (await loadTitlesCache()) ?? []),
      ]);
      setItems(latest);
      setNewForYou(await pickNewForYou(titles, 10));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load new releases");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useFocusEffect(
    useCallback(() => {
      void (async () => {
        try {
          const titles =
            (await fetchTitles().catch(async () => (await loadTitlesCache()) ?? [])) ??
            [];
          setNewForYou(await pickNewForYou(titles, 10));
        } catch {
          // keep previous rail
        }
      })();
    }, [])
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.brand}>New</Text>
      <Text style={styles.sub}>Just dropped</Text>
      <ScrollView contentContainerStyle={styles.content}>
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        <BrandLoader active={loading && items.length === 0} />
        {newForYou.length > 0 ? (
          <View style={styles.railBlock}>
            <SectionHeader title="New for you" />
            <TitleRail
              titles={newForYou}
              chip="New"
              onPressTitle={(t) => router.push(`/title/${t.id}`)}
            />
          </View>
        ) : null}
        {!loading && items.length === 0 ? (
          <EmptyState
            centered
            icon="flame-outline"
            title="No drops yet"
            message="New episodes and chapters will land here. Pull to refresh after a publish."
            ctaLabel="Browse Discover"
            onCta={() => router.push("/")}
          />
        ) : (
          <View style={styles.list}>
            {items.map((row) => {
              const label =
                row.kind === "episode"
                  ? `Ep ${row.item.number} · ${row.item.name}`
                  : `Ch ${row.item.number} · ${row.item.name}`;
              return (
                <Pressable
                  key={`${row.kind}-${row.item.id}`}
                  style={styles.row}
                  onPress={() => {
                    if (row.kind === "episode") {
                      router.push(`/watch/${row.item.id}`);
                    } else if (row.title.type === "comic") {
                      router.push(`/read/comic/${row.item.id}`);
                    } else {
                      router.push(`/read/book/${row.item.id}`);
                    }
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.title}>{row.title.title}</Text>
                    <Text style={styles.meta}>{label}</Text>
                  </View>
                  <Text style={styles.chip}>New</Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
