import { useCallback, useEffect, useMemo, useState } from "react";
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
import { TICKET_PACKS } from "../monetization/config";
import {
  isPackConfigured,
  purchaseTicketPack,
  restorePurchases,
} from "../monetization/iap";
import { getTicketBalance } from "../monetization/wallet";
import { useTheme } from "../theme/ThemeContext";
import { StorePackTile } from "./StorePackTile";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function TicketPacksSheet({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [balance, setBalance] = useState(0);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setBalance(await getTicketBalance());
  }, []);

  useEffect(() => {
    if (visible) void refresh();
  }, [visible, refresh]);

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
              <Text style={styles.kicker}>BOX OFFICE</Text>
              <Text style={styles.title}>Get Tickets</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button">
              <Ionicons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>

          <View style={styles.heroRow}>
            <Image
              source={require("../../assets/monetization/ticket-pack-big.png")}
              style={styles.heroArt}
              resizeMode="contain"
              fadeDuration={0}
            />
            <View style={styles.heroCopy}>
              <Text style={styles.balance}>You have {balance}</Text>
              <Text style={styles.hint}>
                Tickets unlock boosts & extras. Paid with {storeLabel} In‑App
                Purchase when product IDs are live.
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.packRow}
          >
            {TICKET_PACKS.map((pack) => {
              const ready = isPackConfigured(pack);
              return (
                <StorePackTile
                  key={pack.id}
                  image={pack.image}
                  title={pack.label}
                  subtitle={ready ? `Via ${storeLabel}` : "Coming soon"}
                  priceLabel={pack.priceLabel}
                  compareAtPriceLabel={pack.compareAtPriceLabel}
                  badge={pack.badge}
                  busy={busyId === pack.id}
                  onPress={async () => {
                    if (busyId) return;
                    setBusyId(pack.id);
                    try {
                      const result = await purchaseTicketPack(pack);
                      if (result.ok) {
                        await refresh();
                        Alert.alert(
                          "Purchased",
                          `+${result.ticketsGranted} tickets`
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
    heroRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginBottom: 16,
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.line,
      padding: 10,
    },
    heroArt: { width: 72, height: 72 },
    heroCopy: { flex: 1, gap: 4 },
    balance: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "800",
    },
    hint: {
      color: colors.muted,
      fontSize: 12,
      lineHeight: 16,
    },
    packRow: {
      gap: 10,
      paddingVertical: 8,
      paddingHorizontal: 2,
      paddingBottom: 4,
    },
    restore: { alignSelf: "center", paddingVertical: 12 },
    restoreText: { color: colors.muted, fontSize: 13, fontWeight: "600" },
  });
}
