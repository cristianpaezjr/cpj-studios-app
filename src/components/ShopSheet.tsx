import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/src/theme/AppText";
import { SHOP_COLUMNS } from "../monetization/config";
import {
  fetchShopProducts,
  isFourthwallConfigured,
  openProductCheckout,
  type ShopProduct,
} from "../monetization/fourthwall";
import { useTheme } from "../theme/ThemeContext";

type Props = {
  visible: boolean;
  onClose: () => void;
};

const H_PAD = 16;
const GAP = 10;

/** Landscape video merch (Twitch/Kick VODs) — avoid square letterboxing. */
function isVideoProduct(product: ShopProduct): boolean {
  const hay = `${product.name} ${product.slug}`.toLowerCase();
  if (/\b(twitch|kick)\b/.test(hay)) return true;
  return (
    product.fromDigitalPreview &&
    /\b(vod|stream|video|recording|replay|live)\b/.test(hay)
  );
}

export function ShopSheet({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const tileWidth = useMemo(() => {
    const w = Dimensions.get("window").width;
    const inner = w - H_PAD * 2 - GAP * (SHOP_COLUMNS - 1);
    return Math.floor(inner / SHOP_COLUMNS);
  }, []);

  const load = useCallback(async () => {
    if (!isFourthwallConfigured()) {
      setError("Shop token not configured");
      setProducts([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const next = await fetchShopProducts();
      setProducts(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load shop");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (visible) void load();
  }, [visible, load]);

  const onBuy = async (product: ShopProduct) => {
    if (busyId) return;
    setBusyId(product.id);
    try {
      await openProductCheckout(product);
    } catch (e) {
      Alert.alert(
        "Checkout",
        e instanceof Error ? e.message : "Could not open checkout"
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.sheet, { paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Shop</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>
        <Text style={styles.hint}>
          New & Trending
          {products.some((p) => p.fromDigitalPreview)
            ? " · digital preview included"
            : ""}
          . Checkout opens securely — not the old shop browse page.
        </Text>

        {loading ? (
          <ActivityIndicator color={colors.accent} style={{ marginTop: 24 }} />
        ) : null}
        {error && !loading ? (
          <View style={styles.errorBlock}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable onPress={() => void load()} hitSlop={8}>
              <Text style={styles.retry}>Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {!loading && !error && products.length === 0 ? (
          <Text style={styles.empty}>
            Catalog’s quiet — pull to close and try again later, or check the
            studio shop online.
          </Text>
        ) : null}

        <ScrollView
          contentContainerStyle={[
            styles.grid,
            { paddingBottom: Math.max(insets.bottom, 16) + 24 },
          ]}
        >
          {products.map((product) => {
            const video = isVideoProduct(product);
            return (
              <Pressable
                key={product.id}
                style={[styles.tile, { width: tileWidth }]}
                onPress={() => void onBuy(product)}
                disabled={busyId === product.id}
                accessibilityRole="button"
                accessibilityLabel={`${product.name}, ${product.priceLabel}`}
              >
                <View
                  style={[
                    styles.imageWrap,
                    { width: tileWidth },
                    video ? styles.imageWrapVideo : styles.imageWrapSquare,
                  ]}
                >
                  {product.imageUrl ? (
                    <Image
                      source={{ uri: product.imageUrl }}
                      style={styles.image}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={[styles.image, styles.imageFallback]} />
                  )}
                  {busyId === product.id ? (
                    <View style={styles.busyOverlay}>
                      <ActivityIndicator color={colors.onAccent} />
                    </View>
                  ) : null}
                </View>
                <Text style={styles.name} numberOfLines={2}>
                  {product.name}
                </Text>
                <Text style={styles.price}>{product.priceLabel}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </Modal>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    sheet: {
      flex: 1,
      backgroundColor: colors.bg,
      paddingHorizontal: H_PAD,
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
      fontWeight: "700",
    },
    hint: {
      color: colors.muted,
      fontSize: 13,
      marginBottom: 16,
      lineHeight: 18,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: GAP,
    },
    tile: {
      marginBottom: 4,
    },
    imageWrap: {
      borderRadius: 12,
      overflow: "hidden",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
    },
    imageWrapSquare: {
      aspectRatio: 1,
    },
    imageWrapVideo: {
      // Fill the tile edge-to-edge for landscape Twitch/Kick thumbs
      aspectRatio: 16 / 9,
    },
    image: {
      width: "100%",
      height: "100%",
    },
    imageFallback: {
      backgroundColor: colors.line,
    },
    busyOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.overlay,
      alignItems: "center",
      justifyContent: "center",
    },
    name: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "600",
      marginTop: 6,
      minHeight: 32,
    },
    price: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "700",
      marginTop: 2,
    },
    errorBlock: {
      gap: 8,
      marginTop: 12,
      marginBottom: 8,
    },
    errorText: {
      color: colors.danger,
      fontSize: 13,
    },
    retry: {
      color: colors.accent,
      fontWeight: "700",
      fontSize: 14,
    },
    empty: {
      color: colors.muted,
      marginTop: 24,
      textAlign: "center",
    },
  });
}
