import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Title } from "../types/content";
import { colors } from "../theme/colors";

type Props = {
  title: Title;
  onPress: () => void;
  trailing?: string;
};

export function TitleCard({ title, onPress, trailing }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row} accessibilityRole="button">
      <Image source={{ uri: title.cover_url }} style={styles.cover} />
      <View style={styles.copy}>
        <Text style={styles.name} numberOfLines={2}>
          {title.title}
        </Text>
        <Text style={styles.meta}>
          {title.type}
          {title.tags.length ? ` · ${title.tags[0]}` : ""}
        </Text>
      </View>
      {trailing ? <Text style={styles.chip}>{trailing}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 8,
  },
  cover: {
    width: 56,
    height: 72,
    borderRadius: 8,
    backgroundColor: colors.line,
  },
  copy: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    textTransform: "capitalize",
  },
  chip: {
    color: colors.accent,
    fontSize: 11,
    borderWidth: 1,
    borderColor: "rgba(232,255,71,0.4)",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    overflow: "hidden",
  },
});
