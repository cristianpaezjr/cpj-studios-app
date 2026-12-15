import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Switch, View } from "react-native";
import { Text, TextInput } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SocialLinksGrid } from "./SocialLinksGrid";
import { TitleCard } from "./TitleCard";
import { fetchSocialLinks } from "../catalog/queries";
import { LEGAL_DOC_LIST } from "../legal/documents";
import { BOX_OFFICE_TICKETS } from "../monetization/config";
import type { SocialLink, Title } from "../types/content";
import { useTheme } from "../theme/ThemeContext";
import { ShopSheet } from "./ShopSheet";
import { StudioPassSheet } from "./StudioPassSheet";
import { TicketCard } from "./TicketCard";
import { TicketPacksSheet } from "./TicketPacksSheet";

type SearchProps = {
  visible: boolean;
  onClose: () => void;
  titles: Title[];
  onOpenTitle: (id: string) => void;
};

export function SearchMenu({
  visible,
  onClose,
  titles,
  onOpenTitle,
}: SearchProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const styles = useMemo(() => makeStyles(colors), [colors]);

  useEffect(() => {
    if (!visible) setQuery("");
  }, [visible]);

  const recentNew = useMemo(() => {
    return [...titles]
      .filter((t) => (t.tags ?? []).includes("new") || t.featured)
      .sort(
        (a, b) =>
          Date.parse(b.published_at || "") - Date.parse(a.published_at || "")
      )
      .slice(0, 3);
  }, [titles]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return recentNew;
    return titles
      .filter((t) => {
        const hay = `${t.title} ${t.blurb} ${(t.tags ?? []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [titles, query, recentNew]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.sheet, { paddingTop: insets.top + 8 }]}>
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>Search</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search titles"
            placeholderTextColor={colors.muted}
            style={styles.input}
            autoFocus
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
        <Text style={styles.sectionLabel}>
          {query.trim() ? "Results" : "Recent new updates"}
        </Text>
        <ScrollView contentContainerStyle={styles.list}>
          {results.length === 0 ? (
            <Text style={styles.empty}>
              No matches — try a shorter word or another title.
            </Text>
          ) : (
            results.map((title) => (
              <TitleCard
                key={title.id}
                title={title}
                trailing="Open"
                onPress={() => {
                  onClose();
                  onOpenTitle(title.id);
                }}
              />
            ))
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

type SettingsProps = {
  visible: boolean;
  onClose: () => void;
};

function SettingsLinkRow({
  label,
  sub,
  onPress,
  styles,
  colors,
}: {
  label: string;
  sub?: string;
  onPress: () => void;
  styles: ReturnType<typeof makeStyles>;
  colors: ReturnType<typeof useTheme>["colors"];
}) {
  return (
    <Pressable
      style={styles.linkRow}
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={label}
    >
      <View style={styles.linkCopy}>
        <Text style={styles.linkTitle}>{label}</Text>
        {sub ? <Text style={styles.linkSub}>{sub}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

export function SettingsMenu({ visible, onClose }: SettingsProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, mode, setMode } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketsOpen, setTicketsOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  useEffect(() => {
    if (!visible) return;
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSocialLinks();
        if (alive) setLinks(data);
      } catch (e) {
        if (alive) {
          setLinks([]);
          setError(e instanceof Error ? e.message : "Could not load socials");
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.sheet, { paddingTop: insets.top + 8 }]}>
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>Settings</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.settingsScroll}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleCopy}>
              <Text style={styles.toggleTitle}>Appearance</Text>
              <Text style={styles.toggleSub}>
                {mode === "dark" ? "Night mode" : "Day mode"}
              </Text>
            </View>
            <View style={styles.toggleControl}>
              <Ionicons
                name={mode === "dark" ? "moon" : "sunny"}
                size={18}
                color={colors.accent}
              />
              <Switch
                value={mode === "dark"}
                onValueChange={(on) => setMode(on ? "dark" : "light")}
                trackColor={{ false: colors.line, true: colors.accent }}
                thumbColor={mode === "dark" ? colors.onAccent : "#FFFFFF"}
                accessibilityLabel="Toggle day and night mode"
              />
            </View>
          </View>

          <Text style={styles.sectionLabel}>Box Office</Text>
          <View style={styles.boxOfficeList}>
            {BOX_OFFICE_TICKETS.map((ticket) => (
              <TicketCard
                key={ticket.id}
                kind={ticket.kind}
                title={ticket.title}
                subtitle={ticket.subtitle}
                stub={ticket.stub}
                wide
                onPress={() => {
                  if (ticket.kind === "tickets") {
                    setTicketsOpen(true);
                    return;
                  }
                  if (ticket.kind === "studio_pass") {
                    setPassOpen(true);
                    return;
                  }
                  if (ticket.kind === "shop") {
                    setShopOpen(true);
                  }
                }}
              />
            ))}
          </View>

          <Text style={styles.sectionLabel}>Help</Text>
          <SettingsLinkRow
            label="Dev Updates"
            sub="Bugs tracker & studio notes"
            onPress={() => {
              onClose();
              router.push("/dev-updates");
            }}
            styles={styles}
            colors={colors}
          />

          <Text style={styles.sectionLabel}>Legal</Text>
          {LEGAL_DOC_LIST.map((doc) => (
            <SettingsLinkRow
              key={doc.id}
              label={doc.title}
              sub="In-app · JRTV specific"
              onPress={() => {
                onClose();
                router.push(`/legal/${doc.id}`);
              }}
              styles={styles}
              colors={colors}
            />
          ))}

          <Text style={styles.sectionLabel}>Follow Us</Text>
          {loading ? <ActivityIndicator color={colors.accent} /> : null}
          {error ? <Text style={styles.empty}>{error}</Text> : null}
          {!loading && !error ? (
            <SocialLinksGrid links={links} compact />
          ) : null}

          <Text style={styles.footerNote}>
            Tickets & Studio Pass use Apple / Google billing when product IDs are
            configured. Shop products check out via Fourthwall hosted checkout.
          </Text>
        </ScrollView>

        <TicketPacksSheet
          visible={ticketsOpen}
          onClose={() => setTicketsOpen(false)}
        />
        <StudioPassSheet
          visible={passOpen}
          onClose={() => setPassOpen(false)}
        />
        <ShopSheet visible={shopOpen} onClose={() => setShopOpen(false)} />
      </View>
    </Modal>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    sheet: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: 16,
    },
    sheetHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14,
    },
    sheetTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
    },
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.line,
      paddingHorizontal: 12,
      paddingVertical: 10,
      marginBottom: 16,
    },
    input: {
      flex: 1,
      color: colors.text,
      fontSize: 16,
      padding: 0,
    },
    sectionLabel: {
      color: colors.muted,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: 10,
      marginTop: 8,
    },
    list: {
      gap: 10,
      paddingBottom: 40,
    },
    settingsScroll: {
      gap: 8,
      paddingBottom: 48,
    },
    boxOfficeList: {
      gap: 10,
      marginBottom: 4,
    },
    empty: {
      color: colors.muted,
      fontSize: 14,
    },
    toggleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.line,
      paddingHorizontal: 14,
      paddingVertical: 12,
      marginBottom: 10,
      gap: 12,
    },
    toggleCopy: {
      flex: 1,
      gap: 2,
    },
    toggleTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "700",
    },
    toggleSub: {
      color: colors.muted,
      fontSize: 12,
    },
    toggleControl: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    linkRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.line,
      paddingHorizontal: 14,
      paddingVertical: 12,
      gap: 10,
    },
    linkCopy: { flex: 1, gap: 2 },
    linkTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "600",
    },
    linkSub: {
      color: colors.muted,
      fontSize: 12,
    },
    footerNote: {
      color: colors.muted,
      fontSize: 11,
      lineHeight: 16,
      marginTop: 18,
    },
  });
}
