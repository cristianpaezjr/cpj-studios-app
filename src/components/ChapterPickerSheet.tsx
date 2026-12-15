import { useEffect, useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/src/theme/AppText";
import { ChapterAccordionRow } from "./ChapterAccordionRow";
import type { Chapter } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  visible: boolean;
  chapters: Chapter[];
  currentChapterId: string;
  currentPageIndex?: number;
  onClose: () => void;
  /** Jump to a page in a chapter (0-based page index). */
  onSelectPage: (chapterId: string, pageIndex: number) => void;
};

export function ChapterPickerSheet({
  visible,
  chapters,
  currentChapterId,
  onClose,
  onSelectPage,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [expandedId, setExpandedId] = useState<string | null>(currentChapterId);

  useEffect(() => {
    if (visible) {
      setExpandedId(currentChapterId);
    }
  }, [visible, currentChapterId]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        sheet: {
          flex: 1,
          backgroundColor: colors.bg,
          paddingHorizontal: 16,
        },
        header: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        },
        title: {
          color: colors.text,
          fontSize: 22,
          fontWeight: "800",
        },
        list: { gap: 10, paddingBottom: 40 },
        empty: { color: colors.muted, fontSize: 14 },
        hint: {
          color: colors.muted,
          fontSize: 12,
          marginBottom: 12,
        },
      }),
    [colors]
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.sheet, { paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Chapters & pages</Text>
          <Pressable
            onPress={onClose}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Close page picker"
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>
        <Text style={styles.hint}>
          Expand a chapter, then pick a page to jump there.
        </Text>
        <ScrollView contentContainerStyle={styles.list}>
          {chapters.length === 0 ? (
            <Text style={styles.empty}>
              No chapters to jump to yet.
            </Text>
          ) : (
            chapters.map((ch) => (
              <ChapterAccordionRow
                key={ch.id}
                chapter={ch}
                expanded={expandedId === ch.id}
                onToggle={() =>
                  setExpandedId((cur) => (cur === ch.id ? null : ch.id))
                }
                onSelectPage={(pageIndex) => {
                  onSelectPage(ch.id, pageIndex);
                  onClose();
                }}
              />
            ))
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}
