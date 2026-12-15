import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "@/src/theme/AppText";
import {
  chapterPageCount,
  chapterPageLabel,
  chapterPageMenuItems,
} from "../catalog/chapterPages";
import type { Chapter } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  chapter: Chapter;
  expanded: boolean;
  onToggle: () => void;
  onSelectPage: (pageIndex: number) => void;
};

export function ChapterAccordionRow({
  chapter,
  expanded,
  onToggle,
  onSelectPage,
}: Props) {
  const { colors } = useTheme();
  const pageCount = chapterPageCount(chapter);
  const menuItems = chapterPageMenuItems(chapter);
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          backgroundColor: colors.surface,
          borderRadius: 12,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: colors.line,
        },
        row: {
          padding: 14,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        },
        copy: { flex: 1 },
        label: {
          color: colors.text,
          fontSize: 14,
          fontWeight: "600",
          marginBottom: 2,
        },
        meta: { color: colors.muted, fontSize: 12 },
        menu: {
          borderTopWidth: 1,
          borderTopColor: colors.line,
          paddingVertical: 4,
        },
        pageRow: {
          paddingVertical: 12,
          paddingHorizontal: 14,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        },
        pageLabel: {
          color: colors.text,
          fontSize: 14,
          fontWeight: "600",
        },
        pageCta: {
          color: colors.accent,
          fontWeight: "700",
          fontSize: 12,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={onToggle}
        style={styles.row}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={`${chapter.number}. ${chapter.name}, ${chapterPageLabel(pageCount)}`}
      >
        <View style={styles.copy}>
          <Text style={styles.label}>
            {chapter.number}. {chapter.name}
          </Text>
          <Text style={styles.meta}>{chapterPageLabel(pageCount)}</Text>
        </View>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={18}
          color={colors.muted}
        />
      </Pressable>

      {expanded && menuItems.length > 0 ? (
        <View style={styles.menu} accessibilityRole="menu">
          {menuItems.map((item) => (
            <Pressable
              key={item.index}
              style={styles.pageRow}
              onPress={() => onSelectPage(item.index)}
              accessibilityRole="menuitem"
              accessibilityLabel={item.label}
            >
              <Text style={styles.pageLabel}>{item.label}</Text>
              <Text style={styles.pageCta}>Open</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}
