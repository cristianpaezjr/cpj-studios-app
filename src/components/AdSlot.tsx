import type { ReactNode } from "react";
import { View } from "react-native";
import { ADS_CONFIG, HOUSE_PROMOS } from "../monetization/config";
import type { AdSlotId } from "../monetization/types";
import { TicketCard } from "./TicketCard";

type Props = {
  slotId: AdSlotId;
  wide?: boolean;
  onPressHouse: (url?: string) => void;
  /** Future: pass network banner as children when ADS_CONFIG.enabled */
  networkBanner?: ReactNode;
};

/**
 * House promo ticket by default. When ads.enabled + unitIds[slotId] exist,
 * render `networkBanner` inside the same chrome (caller supplies SDK view).
 */
export function AdSlot({ slotId, wide, onPressHouse, networkBanner }: Props) {
  const promo = HOUSE_PROMOS[slotId];
  const unitId = ADS_CONFIG.unitIds[slotId];
  const useNetwork = ADS_CONFIG.enabled && !!unitId && !!networkBanner;

  if (useNetwork) {
    return <View>{networkBanner}</View>;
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
