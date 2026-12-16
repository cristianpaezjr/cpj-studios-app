import { useEffect, useMemo, useState, type ComponentType } from "react";
import { StyleSheet, View } from "react-native";
import {
  bannerSizeForSlot,
  getAdsModule,
  initializeAds,
  nativeBannerAdSize,
  unitIdForSlot,
  type AdBannerSize,
} from "@/src/monetization/ads";
import { ADS_CONFIG } from "@/src/monetization/config";
import type { AdSlotId } from "@/src/monetization/types";
import { AdMobPlaceholder } from "./AdMobPlaceholder";

type Props = {
  slotId: AdSlotId;
  wide?: boolean;
  onPressFallback?: () => void;
};

type BannerProps = {
  unitId: string;
  size: string;
  onAdFailedToLoad?: (error: { message?: string }) => void;
};

/**
 * Live AdMob banner when a native build + SDK are available.
 * Falls back to the visual placeholder in Expo Go / on load failure.
 */
export function AdMobBanner({ slotId, wide, onPressFallback }: Props) {
  const size: AdBannerSize = bannerSizeForSlot(slotId, wide);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [BannerAd, setBannerAd] = useState<ComponentType<BannerProps> | null>(
    null
  );

  const unitId = useMemo(() => unitIdForSlot(slotId, size), [slotId, size]);
  const adSize = useMemo(() => nativeBannerAdSize(size), [size]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!ADS_CONFIG.enabled) return;
      const ok = await initializeAds();
      const ads = getAdsModule();
      if (!alive) return;
      if (!ok || !ads?.BannerAd || !unitId) {
        setFailed(true);
        return;
      }
      setBannerAd(() => ads.BannerAd as ComponentType<BannerProps>);
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, [unitId]);

  if (!ready || failed || !BannerAd || !unitId) {
    if (!ADS_CONFIG.placeholderMode) return null;
    return (
      <AdMobPlaceholder
        slotId={slotId}
        size={size}
        unitId={unitId ?? ADS_CONFIG.unitIds[slotId]}
        onPress={onPressFallback}
      />
    );
  }

  return (
    <View style={styles.wrap}>
      <BannerAd
        unitId={unitId}
        size={adSize}
        onAdFailedToLoad={() => setFailed(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    alignItems: "center",
    overflow: "hidden",
  },
});
