import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text, TextInput } from "@/src/theme/AppText";
import {
  SUPPORT_EMAIL,
  openBugReportMailto,
} from "../support/bugReport";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function BugReportSheet({ visible, onClose }: Props) {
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

  const sendFilled = async () => {
    if (!what.trim()) {
      Alert.alert("Almost there", "Say a bit about what went wrong.");
      return;
    }
    setBusy(true);
    try {
      await openBugReportMailto({
        whatHappened: what,
        whereInApp: where,
      });
      onClose();
    } finally {
      setBusy(false);
    }
  };

  const openBlankMail = async () => {
    setBusy(true);
    try {
      await openBugReportMailto();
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
        <View style={[styles.sheet, { paddingTop: insets.top + 8 }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Spotted a Bug?</Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
              <Ionicons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>
          <Text style={styles.hint}>
            Fill this in the app, then we’ll open your mail app to{" "}
            {SUPPORT_EMAIL}. Or skip the form and open mail blank.
          </Text>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingBottom: Math.max(insets.bottom, 16) + 24,
              gap: 12,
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
              style={[styles.primaryBtn, busy && styles.btnDisabled]}
              onPress={() => void sendFilled()}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel="Send bug report via email"
            >
              <Ionicons name="send" size={16} color={colors.onAccent} />
              <Text style={styles.primaryText}>Send via email</Text>
            </Pressable>

            <Pressable
              style={styles.secondaryBtn}
              onPress={() => void openBlankMail()}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel="Open mail app with blank bug template"
            >
              <Ionicons name="mail-outline" size={16} color={colors.text} />
              <Text style={styles.secondaryText}>Open mail app instead</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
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
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    title: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
    },
    hint: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 18,
      marginBottom: 16,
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
    inputTall: {
      minHeight: 96,
    },
    primaryBtn: {
      marginTop: 8,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.accent,
      borderRadius: 12,
      paddingVertical: 14,
    },
    primaryText: {
      color: colors.onAccent,
      fontWeight: "800",
      fontSize: 15,
    },
    secondaryBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderRadius: 12,
      paddingVertical: 14,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    secondaryText: {
      color: colors.text,
      fontWeight: "700",
      fontSize: 14,
    },
    btnDisabled: {
      opacity: 0.6,
    },
  });
}
