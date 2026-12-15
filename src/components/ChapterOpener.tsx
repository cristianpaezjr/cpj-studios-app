import { useMemo } from "react";
import { Image, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { Chapter } from "../types/content";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  chapter: Chapter;
  bookTitle?: string;
  /** Book cover or chapter art; falls back to a seeded placeholder. */
  imageUrl?: string;
};

function placeholderUri(chapter: Chapter): string {
  const seed = encodeURIComponent(chapter.id.slice(0, 12) || chapter.number);
  return `https://picsum.photos/seed/jrtv-chapter-${seed}/900/520`;
}

/**
 * Chapter header block — sits at the top of page 1 for every book chapter.
 */
export function ChapterOpener({ chapter, bookTitle, imageUrl }: Props) {
  const { colors } = useTheme();
  const uri = imageUrl?.trim() || placeholderUri(chapter);
  const styles = useMemo(
    () =>
      StyleSheet.create({
        plate: {
          borderWidth: 1,
          borderColor: colors.line,
          backgroundColor: colors.surface,
          overflow: "hidden",
          width: "100%",
          maxWidth: "100%",
        },
        image: {
          width: "100%",
          maxWidth: "100%",
          height: 160,
          backgroundColor: colors.line,
        },
        copy: {
          paddingVertical: 22,
          paddingHorizontal: 20,
          alignItems: "center",
          gap: 10,
        },
        rule: {
          width: 40,
          height: 2,
          backgroundColor: colors.accent,
        },
        kicker: {
          color: colors.accent,
          fontSize: 11,
          fontWeight: "800",
          letterSpacing: 2,
          textTransform: "uppercase",
        },
        name: {
          color: colors.text,
          fontSize: 24,
          fontWeight: "800",
          textAlign: "center",
          letterSpacing: -0.3,
        },
        book: {
          color: colors.muted,
          fontSize: 12,
          textAlign: "center",
        },
      }),
    [colors]
  );

  return (
    <View style={styles.plate} accessibilityRole="header">
      <Image
        source={{ uri }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={`${chapter.name} chapter image`}
      />
      <View style={styles.copy}>
        <Text style={styles.kicker}>Chapter {chapter.number}</Text>
        <View style={styles.rule} />
        <Text style={styles.name}>{chapter.name}</Text>
        {bookTitle ? <Text style={styles.book}>{bookTitle}</Text> : null}
      </View>
    </View>
  );
}
