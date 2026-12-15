import AsyncStorage from "@react-native-async-storage/async-storage";

const NAME_KEY = "jrtv.localDisplayName";
const CHANGES_KEY = "jrtv.localDisplayNameChanges";

/** Shown until the viewer sets their own name (device-local only). */
export const DEFAULT_DISPLAY_NAME = "JRTV viewer";

/** Hard cap on display-name edits (keeps support / CS lookups stable). */
export const MAX_DISPLAY_NAME_CHANGES = 3;

const MAX_LEN = 32;

export type NameChangeStatus = {
  used: number;
  remaining: number;
  max: number;
  canChange: boolean;
};

export type SetDisplayNameResult =
  | { ok: true; name: string; status: NameChangeStatus }
  | {
      ok: false;
      reason: "limit" | "unchanged";
      name: string;
      status: NameChangeStatus;
    };

export function normalizeDisplayName(raw: string): string {
  const trimmed = raw.replace(/\s+/g, " ").trim();
  if (!trimmed) return DEFAULT_DISPLAY_NAME;
  return trimmed.slice(0, MAX_LEN);
}

async function readChangeCount(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(CHANGES_KEY);
    const n = raw ? Number(raw) : 0;
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(MAX_DISPLAY_NAME_CHANGES, Math.floor(n));
  } catch {
    return 0;
  }
}

export async function getNameChangeStatus(): Promise<NameChangeStatus> {
  const used = await readChangeCount();
  const remaining = Math.max(0, MAX_DISPLAY_NAME_CHANGES - used);
  return {
    used,
    remaining,
    max: MAX_DISPLAY_NAME_CHANGES,
    canChange: remaining > 0,
  };
}

export async function getDisplayName(): Promise<string> {
  try {
    const stored = await AsyncStorage.getItem(NAME_KEY);
    if (!stored) return DEFAULT_DISPLAY_NAME;
    return normalizeDisplayName(stored);
  } catch {
    return DEFAULT_DISPLAY_NAME;
  }
}

export async function setDisplayName(
  raw: string
): Promise<SetDisplayNameResult> {
  const current = await getDisplayName();
  const next = normalizeDisplayName(raw);
  const status = await getNameChangeStatus();

  if (next === current) {
    return { ok: false, reason: "unchanged", name: current, status };
  }

  if (!status.canChange) {
    return { ok: false, reason: "limit", name: current, status };
  }

  if (next === DEFAULT_DISPLAY_NAME) {
    await AsyncStorage.removeItem(NAME_KEY);
  } else {
    await AsyncStorage.setItem(NAME_KEY, next);
  }

  const used = status.used + 1;
  await AsyncStorage.setItem(CHANGES_KEY, String(used));
  const nextStatus: NameChangeStatus = {
    used,
    remaining: Math.max(0, MAX_DISPLAY_NAME_CHANGES - used),
    max: MAX_DISPLAY_NAME_CHANGES,
    canChange: used < MAX_DISPLAY_NAME_CHANGES,
  };

  return { ok: true, name: next, status: nextStatus };
}
