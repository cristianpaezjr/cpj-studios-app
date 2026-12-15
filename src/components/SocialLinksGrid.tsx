import { useMemo } from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import type { SocialLink } from "../types/content";
import { SocialIcon } from "./SocialIcon";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  links: SocialLink[];
  compact?: boolean;
  /** Logos only in a horizontal wrap row (Me tab). */
  logosRow?: boolean;
};

export function SocialLinksGrid({ links, compact, logosRow }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        grid: logosRow
          ? {
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: 12,
              paddingVertical: 4,
            }
          : {
              flexDirection: "row",
              flexWrap: "wrap",
              gap: compact ? 8 : 10,
            },
        card: logosRow
          ? {
              alignItems: "center",
              justifyContent: "center",
              padding: 4,
            }
          : {
              width: "31%",
              minHeight: compact ? 84 : 96,
              backgroundColor: colors.surface,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: colors.line,
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: compact ? 8 : 10,
            },
        name: {
          color: colors.text,
          fontSize: 12,
          fontWeight: "600",
          textAlign: "center",
        },
      }),
    [colors, compact, logosRow]
  );

  return (
    <View style={styles.grid}>
      {links.map((link) => (
        <Pressable
          key={link.id}
          style={styles.card}
          onPress={() => {
            void Linking.openURL(link.url).catch(() => undefined);
          }}
          accessibilityRole="link"
          accessibilityLabel={link.name}
        >
          <SocialIcon
            iconKey={link.icon_key}
            size={logosRow ? 28 : compact ? 20 : 24}
          />
          {logosRow ? null : (
            <Text style={styles.name} numberOfLines={1}>
              {link.name}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}
