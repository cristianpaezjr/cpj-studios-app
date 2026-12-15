import { Image, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

/**
 * Official Cristian-Paez-Jr-Studios icon shapes, recolored with brand colors
 * so they stay visible in both day and night mode.
 */
const IMAGE_ICONS: Record<string, number> = {
  website: require("../../assets/social/website.png"),
  threads: require("../../assets/social/threads.png"),
  bluesky: require("../../assets/social/bluesky.png"),
  tiktok: require("../../assets/social/tiktok.png"),
  kick: require("../../assets/social/kick.png"),
  youtube: require("../../assets/social/youtube.png"),
  instagram: require("../../assets/social/instagram.png"),
  x: require("../../assets/social/x.png"),
  facebook: require("../../assets/social/facebook.png"),
  snapchat: require("../../assets/social/snapchat.png"),
  pinterest: require("../../assets/social/pinterest.png"),
  twitch: require("../../assets/social/twitch.png"),
};

type Props = {
  iconKey: string;
  size?: number;
};

export function SocialIcon({ iconKey, size = 22 }: Props) {
  const { colors } = useTheme();
  const source = IMAGE_ICONS[iconKey];
  const box = size + 10;

  return (
    <View
      style={[
        styles.chip,
        {
          width: box,
          height: box,
          borderRadius: Math.round(box * 0.28),
        },
      ]}
    >
      {source ? (
        <Image
          source={source}
          style={{ width: size, height: size }}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Ionicons name="link-outline" size={size} color={colors.muted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
});
