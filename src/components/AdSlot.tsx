import type { ReactNode } from "react";
import { View } from "react-native";
import { ADS_CONFIG, HOUSE_PROMOS } from "../monetization/config";
import type { AdSlotId } from "../monetization/types";
import {
  AdMobPlaceholder,
  adSizeForSlot,
} from "./AdMobPlaceholder";
import { TicketCard } from "./TicketCard";

type Props = {
  slotId: AdSlotId;
  wide?: boolean;
  onPressHouse: (url?: string) => void;
  /** Future: pass live AdMob / network banner when SDK is wired. */
  networkBanner?: ReactNode;
};

/**
 * Ad slot chrome:
 * 1. Live `networkBanner` when ads.enabled + unit id + children
 * 2. AdMob-style placeholder when `placeholderMode` (layout preview)
 * 3. House promo ticket otherwise
 */
export function AdSlot({ slotId, wide, onPressHouse, networkBanner }: Props) {
  const promo = HOUSE_PROMOS[slotId];
  const unitId = ADS_CONFIG.unitIds[slotId];
  const useNetwork = ADS_CONFIG.enabled && !!unitId && !!networkBanner;

  if (useNetwork) {
    return <View>{networkBanner}</View>;
  }

  if (ADS_CONFIG.placeholderMode) {
    return (
      <AdMobPlaceholder
        slotId={slotId}
        size={wide ? adSizeForSlot(slotId) : "banner"}
        unitId={unitId}
        onPress={() => onPressHouse(promo.url)}
      />
    );
  }

  return (
    <TicketCard
      kind="house_ad"
      title={promo.title}
      subtitle={promo.subtitle}
      stub={promo.cta}
      wide={wide}
      onPress={() => onPressHouse(promo.url)}
    />
  );
}
