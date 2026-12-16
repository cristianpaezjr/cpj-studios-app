import { useMemo } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { Text } from "@/src/theme/AppText";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  image?: number;
  title: string;
  subtitle?: string;
  priceLabel: string;
  compareAtPriceLabel?: string;
  badge?: string;
  promoLine?: string;
  busy?: boolean;
  onPress: () => void;
};

/** Game-style IAP pack tile: art + price CTA + optional first-month / sale badge. */
export function StorePackTile({
  image,
  title,
  subtitle,
  priceLabel,
  compareAtPriceLabel,
  badge,
  promoLine,
  busy,
  onPress,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Pressable
      onPress={onPress}
      disabled={busy}
      style={[styles.tile, badge ? styles.tileHighlight : null]}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${priceLabel}`}
    >
      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
      <View style={styles.artWrap}>
        {image != null ? (
          <Image
            source={image}
            style={styles.art}
            resizeMode="contain"
            fadeDuration={0}
          />
        ) : (
          <View style={[styles.art, styles.artFallback]} />
        )}
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={styles.subtitle} numberOfLines={2}>
          {subtitle}
        </Text>
      ) : null}
      {promoLine ? (
        <Text style={styles.promo} numberOfLines={1}>
          {promoLine}
        </Text>
      ) : null}
      <View style={styles.cta}>
        {busy ? (
          <ActivityIndicator color={colors.onAccent} />
        ) : (
          <View style={styles.priceRow}>
            {compareAtPriceLabel ? (
              <Text style={styles.compare}>{compareAtPriceLabel}</Text>
            ) : null}
            <Text style={styles.price}>{priceLabel}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    tile: {
      width: 128,
      backgroundColor: colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      paddingTop: 14,
      paddingBottom: 10,
      paddingHorizontal: 10,
      alignItems: "center",
      gap: 4,
    },
    tileHighlight: {
      borderColor: colors.accent,
      borderWidth: 2,
    },
    badge: {
      position: "absolute",
      top: -8,
      alignSelf: "center",
      zIndex: 2,
      backgroundColor: colors.accent,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 999,
    },
    badgeText: {
      color: colors.onAccent,
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 0.4,
    },
    artWrap: {
      width: 88,
      height: 88,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 4,
    },
    art: {
      width: 84,
      height: 84,
    },
    artFallback: {
      borderRadius: 12,
      backgroundColor: colors.line,
    },
    title: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "800",
      textAlign: "center",
    },
    subtitle: {
      color: colors.muted,
      fontSize: 10,
      textAlign: "center",
      lineHeight: 13,
      minHeight: 26,
    },
    promo: {
      color: colors.accent,
      fontSize: 10,
      fontWeight: "700",
      textAlign: "center",
    },
    cta: {
      marginTop: 6,
      minHeight: 34,
      minWidth: "100%",
      borderRadius: 999,
      backgroundColor: colors.accent,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 10,
      paddingVertical: 8,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    compare: {
      color: colors.onAccent,
      opacity: 0.7,
      fontSize: 11,
      fontWeight: "600",
      textDecorationLine: "line-through",
    },
    price: {
      color: colors.onAccent,
      fontSize: 13,
      fontWeight: "900",
    },
  });
}
