import { Alert } from "react-native";
import type { Title } from "../types/content";
import { beginTitleAccess, tierLabel, type AccessDecision } from "./access";

/**
 * Run before navigating into watch/read.
 * Returns true if the open may proceed.
 */
export async function gateTitleOpen(
  title: Title,
  onUpgrade?: () => void
): Promise<boolean> {
  const decision = await beginTitleAccess(title);
  if (decision.allow) {
    if (decision.mode === "preview" && decision.remainingPreviews === 0) {
      Alert.alert(
        "Fan preview",
        "That was your last free preview this month. Upgrade to Crew or VIP for unlimited access."
      );
    }
    return true;
  }
  showAccessDenied(decision, onUpgrade);
  return false;
}

export function showAccessDenied(
  decision: Extract<AccessDecision, { allow: false }>,
  onUpgrade?: () => void
): void {
  const buttons: {
    text: string;
    style?: "cancel" | "destructive" | "default";
    onPress?: () => void;
  }[] = [{ text: "Not now", style: "cancel" }];
  if (onUpgrade) {
    buttons.push({
      text: `Get ${tierLabel(decision.requiredTier)}`,
      onPress: onUpgrade,
    });
  }
  Alert.alert(
    decision.reason === "preview_cap" ? "Preview limit reached" : "Pass required",
    decision.message,
    buttons
  );
}
