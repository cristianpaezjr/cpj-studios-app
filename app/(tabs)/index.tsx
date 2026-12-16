import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/src/theme/ThemeContext";
import { AdSlot } from "@/src/components/AdSlot";
import { BrandLoader } from "@/src/components/BrandLoader";
import { CategoryChips } from "@/src/components/CategoryChips";
import { ContinueWatchingRow } from "@/src/components/ContinueWatchingRow";
import { EmptyState } from "@/src/components/EmptyState";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { SearchMenu, SettingsMenu } from "@/src/components/HeaderMenus";
import { StudioPassSheet } from "@/src/components/StudioPassSheet";
import { TicketPacksSheet } from "@/src/components/TicketPacksSheet";
import { NewContentSlideshow } from "@/src/components/NewContentSlideshow";
import { PickTile } from "@/src/components/PickTile";
import { RankModePills } from "@/src/components/RankModePills";
import { RankedCoverCard } from "@/src/components/RankedCoverCard";
import { SectionHeader } from "@/src/components/SectionHeader";
import { TitleRail } from "@/src/components/TitleRail";
import {
  filterTitles,
  placeholderDelta,
  placeholderPickNote,
  rankTitles,
  type DiscoverCategory,
  type DiscoverRankMode,
} from "@/src/catalog/filters";
import { pickNewForYou } from "@/src/catalog/newForYou";
import { fetchPopularScores, fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache, saveTitlesCache } from "@/src/catalog/cache";
import {
  getContinueItems,
  resumeHref,
  type ContinueItem,
} from "@/src/library/continue";
import {
  clearAllContinue,
  clearContinueItem,
} from "@/src/library/storage";
import type { Title } from "@/src/types/content";

const RANKED_COUNT = 8;
const PICK_COUNT = 6;

function splitLists(ranked: Title[]) {
  const rankedSlice = ranked.slice(0, RANKED_COUNT);
  const pickStart = Math.min(3, ranked.length);
  let picks = ranked.slice(pickStart, pickStart + PICK_COUNT);
  if (picks.length < Math.min(PICK_COUNT, ranked.length)) {
    const ids = new Set(picks.map((t) => t.id));
    for (const title of ranked) {
      if (picks.length >= PICK_COUNT) break;
      if (!ids.has(title.id)) {
        picks = [...picks, title];
        ids.add(title.id);
      }
    }
  }
  if (picks.length === 0) picks = rankedSlice.slice(0, Math.min(3, rankedSlice.length));
  return { rankedSlice, picks };
}

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, mode } = useTheme();
  const [titles, setTitles] = useState<Title[]>([]);
  const [popularScores, setPopularScores] = useState<Map<string, number>>(
    () => new Map()
  );
  const [category, setCategory] = useState<DiscoverCategory>("All");
  const [rankMode, setRankMode] = useState<DiscoverRankMode>("trending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [ticketsOpen, setTicketsOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [continueItems, setContinueItems] = useState<ContinueItem[]>([]);
  const [newForYou, setNewForYou] = useState<Title[]>([]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg },
        header: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingBottom: 8,
        },
        brandLogo: { width: 108, height: 36 },
        headerActions: {
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
        },
        headerHit: { padding: 6 },
        chipsWrap: {
          paddingHorizontal: 16,
          paddingBottom: 10,
          borderBottomWidth: 1,
          borderBottomColor: colors.line,
        },
        content: {
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 120,
        },
        rankRow: { gap: 10, paddingRight: 8, marginBottom: 22 },
        continueBlock: { marginBottom: 18 },
        picksBlock: { marginTop: 4 },
        pickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
        midTicket: { marginBottom: 18 },
      }),
    [colors]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [data, scores] = await Promise.all([
        fetchTitles(),
        fetchPopularScores(7, 50).catch(() => new Map<string, number>()),
      ]);
      setTitles(data);
      setPopularScores(scores);
      await saveTitlesCache(data);
    } catch (e) {
      const cached = await loadTitlesCache();
      if (cached?.length) {
        setTitles(cached);
        setError("Offline — showing saved catalog");
      } else {
        setError(e instanceof Error ? e.message : "Failed to load catalog");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const refreshContinue = useCallback(async () => {
    if (titles.length === 0) {
      setContinueItems([]);
      setNewForYou([]);
      return;
    }
    const byId = new Map(titles.map((t) => [t.id, t]));
    const [cont, fresh] = await Promise.all([
      getContinueItems(byId, 10),
      pickNewForYou(titles, 10),
    ]);
    setContinueItems(cont);
    setNewForYou(fresh);
  }, [titles]);

  useFocusEffect(
    useCallback(() => {
      void refreshContinue();
    }, [refreshContinue])
  );

  const filtered = useMemo(
    () => filterTitles(titles, category),
    [titles, category]
  );

  const ranked = useMemo(
    () => rankTitles(filtered, rankMode, popularScores),
    [filtered, rankMode, popularScores]
  );

  const { rankedSlice, picks } = useMemo(() => splitLists(ranked), [ranked]);

  const openTitle = (id: string) => router.push(`/title/${id}`);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 4 }]}>
      <View style={styles.header}>
        <Image
          source={
            mode === "light"
              ? require("../../assets/brand/jrtv-wordmark-dark.png")
              : require("../../assets/brand/jrtv-wordmark.png")
          }
          style={styles.brandLogo}
          accessibilityLabel="JRTV Studios"
          resizeMode="contain"
        />
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Search"
            hitSlop={10}
            onPress={() => setSearchOpen(true)}
            style={styles.headerHit}
          >
            <Ionicons name="search" size={22} color={colors.text} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Settings"
            hitSlop={10}
            onPress={() => setSettingsOpen(true)}
            style={styles.headerHit}
          >
            <Ionicons name="settings-outline" size={22} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <View style={styles.chipsWrap}>
        <CategoryChips selected={category} onSelect={setCategory} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={load}
            tintColor={colors.accent}
          />
        }
      >
        {error ? <ErrorBanner message={error} onRetry={load} /> : null}
        <BrandLoader active={loading && titles.length === 0} />

        {ranked.length === 0 && !loading ? (
          <EmptyState
            centered
            icon="grid-outline"
            title="No titles in this filter"
            message="Try All, pull to refresh, or check back after the next catalog drop."
            ctaLabel="Show all"
            onCta={() => setCategory("All")}
          />
        ) : null}

        {ranked.length > 0 ? (
          <>
            <NewContentSlideshow
              titles={filtered}
              onPressTitle={openTitle}
            />
            {continueItems.length > 0 ? (
              <View style={styles.continueBlock}>
                <SectionHeader
                  title="Continue Watching"
                  actionLabel="Clear"
                  onAction={() => {
                    Alert.alert(
                      "Clear Continue?",
                      "Remove all in-progress titles from this shelf.",
                      [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Clear",
                          style: "destructive",
                          onPress: () => {
                            void clearAllContinue().then(refreshContinue);
                          },
                        },
                      ]
                    );
                  }}
                />
                <ContinueWatchingRow
                  items={continueItems}
                  onPressItem={(item) => router.push(resumeHref(item.resume))}
                  onRemoveItem={(item) => {
                    void clearContinueItem(item.titleId).then(refreshContinue);
                  }}
                />
              </View>
            ) : null}
            {newForYou.length > 0 ? (
              <View style={styles.continueBlock}>
                <SectionHeader title="New for you" />
                <TitleRail
                  titles={newForYou}
                  chip="New"
                  onPressTitle={(t) => openTitle(t.id)}
                />
              </View>
            ) : null}
            <SectionHeader title="Trending & Popular Series" />
            <RankModePills selected={rankMode} onSelect={setRankMode} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.rankRow}
            >
              {rankedSlice.map((title, index) => {
                const delta = placeholderDelta(title.id, index + 1);
                return (
                  <RankedCoverCard
                    key={title.id}
                    title={title}
                    rank={index + 1}
                    deltaLabel={delta.label}
                    deltaUp={delta.kind === "up"}
                    onPress={() => openTitle(title.id)}
                  />
                );
              })}
            </ScrollView>

            <View style={styles.midTicket}>
              <AdSlot
                slotId="discover_after_ranked"
                wide
                onPressHouse={() => setPassOpen(true)}
              />
            </View>

            <View style={styles.picksBlock}>
              <SectionHeader title="Top Picks for You" />
              <View style={styles.pickGrid}>
                {picks.map((title, index) => {
                  const meta = placeholderPickNote(title, index);
                  return (
                    <PickTile
                      key={`${title.id}-${index}`}
                      title={title}
                      badge={meta.badge}
                      note={meta.note}
                      onPress={() => openTitle(title.id)}
                    />
                  );
                })}
              </View>
            </View>

            <View style={styles.midTicket}>
              <AdSlot
                slotId="discover_after_picks"
                wide
                onPressHouse={() => setTicketsOpen(true)}
              />
            </View>
          </>
        ) : null}
      </ScrollView>

      <SearchMenu
        visible={searchOpen}
        onClose={() => setSearchOpen(false)}
        titles={titles}
        onOpenTitle={openTitle}
      />
      <SettingsMenu
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
      <TicketPacksSheet
        visible={ticketsOpen}
        onClose={() => setTicketsOpen(false)}
      />
      <StudioPassSheet
        visible={passOpen}
        onClose={() => setPassOpen(false)}
      />
    </View>
  );
}
