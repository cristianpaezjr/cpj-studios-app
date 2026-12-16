import type { ReactNode } from "react";
import { View } from "react-native";
import { ADS_CONFIG, HOUSE_PROMOS } from "../monetization/config";
import type { AdSlotId } from "../monetization/types";
import { AdMobBanner } from "./AdMobBanner";
import { AdMobPlaceholder, adSizeForSlot } from "./AdMobPlaceholder";
import { TicketCard } from "./TicketCard";

type Props = {
  slotId: AdSlotId;
  wide?: boolean;
  onPressHouse: (url?: string) => void;
  /** Optional override when you pass a custom SDK view from outside. */
  networkBanner?: ReactNode;
};

/**
 * Ad slot chrome:
 * 1. Explicit `networkBanner` children
 * 2. Native AdMob banner (dev/prod build) when `ADS_CONFIG.enabled`
 * 3. AdMob-style placeholder (Expo Go / failures) when `placeholderMode`
 * 4. House promo ticket otherwise
 */
export function AdSlot({ slotId, wide, onPressHouse, networkBanner }: Props) {
  const promo = HOUSE_PROMOS[slotId];
  const unitId = ADS_CONFIG.unitIds[slotId];

  if (networkBanner) {
    return <View>{networkBanner}</View>;
  }

  if (ADS_CONFIG.enabled) {
    return (
      <AdMobBanner
        slotId={slotId}
        wide={wide}
        onPressFallback={() => onPressHouse(promo.url)}
      />
    );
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
