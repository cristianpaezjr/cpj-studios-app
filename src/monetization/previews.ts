import AsyncStorage from "@react-native-async-storage/async-storage";
import { FAN_MONTHLY_PREVIEW_LIMIT } from "./config";

const KEY = "jrtv.fanPreviews.v1";

type PreviewState = {
  /** YYYY-MM in local time */
  monthKey: string;
  /** Title ids already counted this month */
  titleIds: string[];
};

function currentMonthKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

async function readState(): Promise<PreviewState> {
  const monthKey = currentMonthKey();
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return { monthKey, titleIds: [] };
    const parsed = JSON.parse(raw) as PreviewState;
    if (parsed.monthKey !== monthKey) {
      return { monthKey, titleIds: [] };
    }
    return {
      monthKey,
      titleIds: Array.isArray(parsed.titleIds)
        ? parsed.titleIds.filter((id) => typeof id === "string")
        : [],
    };
  } catch {
    return { monthKey, titleIds: [] };
  }
}

async function writeState(state: PreviewState): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}

export async function getFanPreviewUsage(): Promise<{
  used: number;
  limit: number;
  remaining: number;
  titleIds: string[];
}> {
  const state = await readState();
  const used = state.titleIds.length;
  const limit = FAN_MONTHLY_PREVIEW_LIMIT;
  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
    titleIds: state.titleIds,
  };
}

/** True if this title already consumed a preview slot this month. */
export async function hasPreviewedTitle(titleId: string): Promise<boolean> {
  const state = await readState();
  return state.titleIds.includes(titleId);
}

/**
 * Record a Fan preview open for a title (idempotent per title per month).
 * Returns false if the monthly cap is already hit for a new title.
 */
export async function consumeFanPreview(
  titleId: string
): Promise<{ ok: true; remaining: number } | { ok: false; remaining: 0 }> {
  const state = await readState();
  if (state.titleIds.includes(titleId)) {
    return {
      ok: true,
      remaining: Math.max(0, FAN_MONTHLY_PREVIEW_LIMIT - state.titleIds.length),
    };
  }
  if (state.titleIds.length >= FAN_MONTHLY_PREVIEW_LIMIT) {
    return { ok: false, remaining: 0 };
  }
  const next = {
    monthKey: state.monthKey,
    titleIds: [...state.titleIds, titleId],
  };
  await writeState(next);
  return {
    ok: true,
    remaining: Math.max(0, FAN_MONTHLY_PREVIEW_LIMIT - next.titleIds.length),
  };
}
