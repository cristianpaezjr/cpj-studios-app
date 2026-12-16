import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { STUDIO_PASS_TIERS } from "../monetization/config";
import {
  isTierConfigured,
  purchaseStudioPass,
  restorePurchases,
} from "../monetization/iap";
import { useTheme } from "../theme/ThemeContext";
import { StorePackTile } from "./StorePackTile";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function StudioPassSheet({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const storeLabel = Platform.OS === "ios" ? "Apple" : "Google Play";

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View
          style={[
            styles.popup,
            {
              paddingBottom: Math.max(insets.bottom, 16) + 8,
              marginTop: insets.top + 24,
            },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={styles.kicker}>MEMBERSHIP</Text>
              <Text style={styles.title}>Studio Pass</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
              <Ionicons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>

          <View style={styles.promoBanner}>
            <Image
              source={require("../../assets/monetization/ticket-stack.png")}
              style={styles.promoArt}
              resizeMode="contain"
              fadeDuration={0}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTitle}>First month discount</Text>
              <Text style={styles.promoBody}>
                Crew & VIP start cheaper the first month, then renew at $4.99 /
                $9.99 via {storeLabel}. Fan stays free with 5 previews / month
                sitewide. Cancel anytime in store settings.
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.packRow}
          >
            {STUDIO_PASS_TIERS.map((tier) => {
              const ready = isTierConfigured(tier);
              const intro = tier.firstMonthPriceLabel;
              const ctaPrice =
                tier.period === "free"
                  ? "Free"
                  : intro
                    ? intro
                    : tier.priceLabel;
              return (
                <StorePackTile
                  key={tier.id}
                  image={tier.image}
                  title={tier.name}
                  subtitle={tier.blurb}
                  priceLabel={ctaPrice}
                  compareAtPriceLabel={
                    intro && tier.period !== "free" ? tier.priceLabel : undefined
                  }
                  badge={tier.badge}
                  promoLine={
                    intro && tier.period !== "free"
                      ? `Then ${tier.priceLabel}`
                      : ready
                        ? `Via ${storeLabel}`
                        : "Coming soon"
                  }
                  busy={busyId === tier.id}
                  onPress={async () => {
                    if (busyId) return;
                    setBusyId(tier.id);
                    try {
                      if (tier.period === "free") {
                        Alert.alert(
                          "Fan Pass",
                          "You’re on Fan Pass: 5 free previews each month across all app content. Upgrade to Crew or VIP for unlimited unlocks by tier."
                        );
                        return;
                      }
                      const result = await purchaseStudioPass(tier);
                      if (result.ok) {
                        Alert.alert(
                          "Studio Pass",
                          result.active
                            ? `${tier.name} is active on this account.`
                            : "Purchase completed. If access doesn’t show, tap Restore."
                        );
                      } else {
                        Alert.alert(
                          ready ? "Purchase" : "Not configured yet",
                          result.message
                        );
                      }
                    } finally {
                      setBusyId(null);
                    }
                  }}
                />
              );
            })}
          </ScrollView>

          <Pressable
            style={styles.restore}
            onPress={async () => {
              const r = await restorePurchases();
              Alert.alert("Restore", r.message);
            }}
          >
            <Text style={styles.restoreText}>Restore purchases</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: "flex-start",
      paddingHorizontal: 12,
    },
    popup: {
      backgroundColor: colors.bg,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.line,
      paddingTop: 14,
      paddingHorizontal: 14,
      maxHeight: "88%",
    },
    header: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      marginBottom: 10,
    },
    headerCopy: { gap: 2 },
    kicker: {
      color: colors.accent,
      fontSize: 11,
      fontWeight: "800",
      letterSpacing: 1,
    },
    title: {
      color: colors.text,
      fontSize: 24,
      fontWeight: "900",
    },
    promoBanner: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginBottom: 14,
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.accent,
      padding: 10,
    },
    promoArt: { width: 56, height: 56 },
    promoTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "800",
      marginBottom: 2,
    },
    promoBody: {
      color: colors.muted,
      fontSize: 11,
      lineHeight: 15,
    },
    packRow: {
      gap: 10,
      paddingVertical: 8,
      paddingHorizontal: 2,
      paddingBottom: 8,
    },
    restore: { alignSelf: "center", paddingVertical: 12 },
    restoreText: { color: colors.muted, fontSize: 13, fontWeight: "600" },
  });
}
