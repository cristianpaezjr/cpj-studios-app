import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Text, TextInput } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import {
  type DevNote,
  type DevNoteKind,
  fetchDevNotes,
  formatNoteDate,
  statusLabel,
  submitBugReport,
} from "@/src/support/devNotes";
import { openBugReportMailto } from "@/src/support/bugReport";
import { useTheme } from "@/src/theme/ThemeContext";

export default function DevUpdatesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [tab, setTab] = useState<DevNoteKind>("update");
  const [notes, setNotes] = useState<DevNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  const load = useCallback(async (kind: DevNoteKind, soft = false) => {
    if (!soft) setLoading(true);
    setError(null);
    try {
      const next = await fetchDevNotes(kind);
      setNotes(next);
    } catch (e) {
      setNotes([]);
      setError(
        e instanceof Error
          ? e.message
          : "Couldn’t load notes. If this is a fresh project, run supabase/dev-notes.sql."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load(tab);
  }, [tab, load]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.top}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Text style={styles.back}>Back</Text>
        </Pressable>
        <Text style={styles.title}>Dev Updates</Text>
        <View style={{ width: 48 }} />
      </View>
      <Text style={styles.sub}>
        What shipped, what’s broken — Updates from the studio, Bugs from you.
      </Text>

      <View style={styles.toggle}>
        {(["update", "bug"] as const).map((kind) => {
          const on = tab === kind;
          return (
            <Pressable
              key={kind}
              style={[styles.toggleBtn, on && styles.toggleBtnOn]}
              onPress={() => setTab(kind)}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
            >
              <Text style={[styles.toggleText, on && styles.toggleTextOn]}>
                {kind === "update" ? "Updates" : "Bugs"}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {tab === "bug" ? (
        <Pressable
          style={styles.fileBtn}
          onPress={() => setComposeOpen(true)}
          accessibilityRole="button"
        >
          <Ionicons name="bug-outline" size={18} color={colors.onAccent} />
          <Text style={styles.fileBtnText}>File a bug</Text>
        </Pressable>
      ) : null}

      {error ? (
        <ErrorBanner message={error} onRetry={() => void load(tab)} />
      ) : null}

      {loading && !notes.length ? (
        <ActivityIndicator color={colors.accent} style={{ marginTop: 24 }} />
      ) : null}

      <ScrollView
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Math.max(insets.bottom, 16) + 40 },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              void load(tab, true);
            }}
            tintColor={colors.accent}
          />
        }
      >
        {!loading && notes.length === 0 && !error ? (
          <Text style={styles.empty}>
            {tab === "update"
              ? "No studio notes yet."
              : "Inbox’s clear. File a bug if something’s off."}
          </Text>
        ) : null}
        {notes.map((note) => (
          <View key={note.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>{note.title}</Text>
              {tab === "bug" ? (
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>
                    {statusLabel(note.status)}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.cardMeta}>
              {formatNoteDate(note.created_at)}
              {note.platform ? ` · ${note.platform}` : ""}
              {note.app_version ? ` · v${note.app_version}` : ""}
            </Text>
            <Text style={styles.cardBody}>{note.body}</Text>
            {note.where_in_app ? (
              <Text style={styles.cardWhere}>Where: {note.where_in_app}</Text>
            ) : null}
          </View>
        ))}
      </ScrollView>

      <BugComposeModal
        visible={composeOpen}
        onClose={() => setComposeOpen(false)}
        onSubmitted={() => {
          setComposeOpen(false);
          setTab("bug");
          void load("bug");
        }}
      />
    </View>
  );
}

function BugComposeModal({
  visible,
  onClose,
  onSubmitted,
}: {
  visible: boolean;
  onClose: () => void;
  onSubmitted: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [what, setWhat] = useState("");
  const [where, setWhere] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!visible) {
      setWhat("");
      setWhere("");
      setBusy(false);
    }
  }, [visible]);

  const submit = async () => {
    if (!what.trim()) {
      Alert.alert("Almost there", "Say a bit about what went wrong.");
      return;
    }
    setBusy(true);
    try {
      await submitBugReport({ whatHappened: what, whereInApp: where });
      Alert.alert("Got it", "Filed under Bugs — thanks.");
      onSubmitted();
    } catch (e) {
      Alert.alert(
        "Couldn’t file",
        e instanceof Error
          ? e.message
          : "Check connection, or run supabase/dev-notes.sql once."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.compose, { paddingTop: insets.top + 8 }]}>
          <View style={styles.composeHeader}>
            <Text style={styles.composeTitle}>File a bug</Text>
            <Pressable onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              gap: 12,
              paddingBottom: Math.max(insets.bottom, 16) + 24,
            }}
          >
            <Text style={styles.label}>What happened?</Text>
            <TextInput
              style={[styles.input, styles.inputTall]}
              value={what}
              onChangeText={setWhat}
              placeholder="Crash, wrong page, missing video…"
              placeholderTextColor={colors.muted}
              multiline
              textAlignVertical="top"
            />
            <Text style={styles.label}>Where / steps?</Text>
            <TextInput
              style={[styles.input, styles.inputTall]}
              value={where}
              onChangeText={setWhere}
              placeholder="Discover → Soft Static → page 2…"
              placeholderTextColor={colors.muted}
              multiline
              textAlignVertical="top"
            />
            <Pressable
              style={[styles.primaryBtn, busy && { opacity: 0.6 }]}
              disabled={busy}
              onPress={() => void submit()}
            >
              <Text style={styles.primaryText}>Submit bug</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryBtn}
              disabled={busy}
              onPress={() =>
                void openBugReportMailto({
                  whatHappened: what,
                  whereInApp: where,
                })
              }
            >
              <Text style={styles.secondaryText}>Email instead</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: 16,
    },
    top: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 6,
    },
    back: { color: colors.accent, fontWeight: "700", width: 48 },
    title: { color: colors.text, fontSize: 18, fontWeight: "800" },
    sub: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 18,
      marginBottom: 14,
    },
    toggle: {
      flexDirection: "row",
      backgroundColor: colors.surface,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: colors.line,
      padding: 4,
      marginBottom: 12,
    },
    toggleBtn: {
      flex: 1,
      paddingVertical: 10,
      borderRadius: 999,
      alignItems: "center",
    },
    toggleBtnOn: { backgroundColor: colors.accent },
    toggleText: { color: colors.muted, fontWeight: "800", fontSize: 13 },
    toggleTextOn: { color: colors.onAccent },
    fileBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.accent,
      borderRadius: 12,
      paddingVertical: 12,
      marginBottom: 12,
    },
    fileBtnText: {
      color: colors.onAccent,
      fontWeight: "800",
      fontSize: 15,
    },
    list: { gap: 10 },
    empty: {
      color: colors.muted,
      textAlign: "center",
      marginTop: 32,
      lineHeight: 20,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.line,
      padding: 14,
      gap: 6,
    },
    cardTop: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
    },
    cardTitle: {
      flex: 1,
      color: colors.text,
      fontSize: 15,
      fontWeight: "800",
    },
    statusPill: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 999,
      backgroundColor: colors.bg,
      borderWidth: 1,
      borderColor: colors.line,
    },
    statusText: {
      color: colors.muted,
      fontSize: 10,
      fontWeight: "800",
      textTransform: "uppercase",
    },
    cardMeta: { color: colors.muted, fontSize: 11 },
    cardBody: { color: colors.text, fontSize: 13, lineHeight: 18 },
    cardWhere: { color: colors.muted, fontSize: 12, fontStyle: "italic" },
    compose: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: 16,
    },
    composeHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    composeTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
    },
    label: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "700",
    },
    input: {
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      color: colors.text,
      fontSize: 15,
    },
    inputTall: { minHeight: 96 },
    primaryBtn: {
      marginTop: 8,
      backgroundColor: colors.accent,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
    },
    primaryText: {
      color: colors.onAccent,
      fontWeight: "800",
      fontSize: 15,
    },
    secondaryBtn: {
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    secondaryText: {
      color: colors.text,
      fontWeight: "700",
      fontSize: 14,
    },
  });
}
