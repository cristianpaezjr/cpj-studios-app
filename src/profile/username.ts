import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "jrtv.localUsername";
const CHANGES_KEY = "jrtv.localUsernameChanges";

/** Default handle shown as @jrtvviewer until the viewer picks one. */
export const DEFAULT_USERNAME = "jrtvviewer";

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 20;

/** Hard cap on username edits (device-local; keeps handles stable for support). */
export const MAX_USERNAME_CHANGES = 5;

const HANDLE_RE = /^[a-z0-9_]+$/;

export type UsernameChangeStatus = {
  used: number;
  remaining: number;
  max: number;
  canChange: boolean;
};

export type SetUsernameResult =
  | { ok: true; username: string; status: UsernameChangeStatus }
  | {
      ok: false;
      reason: "limit" | "unchanged" | "invalid";
      username: string;
      status: UsernameChangeStatus;
    };

export function normalizeUsername(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/^@+/, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, USERNAME_MAX);
  if (cleaned.length < USERNAME_MIN) return DEFAULT_USERNAME;
  if (!HANDLE_RE.test(cleaned)) return DEFAULT_USERNAME;
  return cleaned;
}

export function formatUsername(handle: string): string {
  return `@${normalizeUsername(handle)}`;
}

export function isValidUsernameDraft(raw: string): boolean {
  const cleaned = raw
    .trim()
    .replace(/^@+/, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "");
  return (
    cleaned.length >= USERNAME_MIN &&
    cleaned.length <= USERNAME_MAX &&
    HANDLE_RE.test(cleaned)
  );
}

async function readChangeCount(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(CHANGES_KEY);
    const n = raw ? Number(raw) : 0;
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(MAX_USERNAME_CHANGES, Math.floor(n));
  } catch {
    return 0;
  }
}

export async function getUsernameChangeStatus(): Promise<UsernameChangeStatus> {
  const used = await readChangeCount();
  const remaining = Math.max(0, MAX_USERNAME_CHANGES - used);
  return {
    used,
    remaining,
    max: MAX_USERNAME_CHANGES,
    canChange: remaining > 0,
  };
}

export async function getUsername(): Promise<string> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_USERNAME;
    return normalizeUsername(stored);
  } catch {
    return DEFAULT_USERNAME;
  }
}

export async function setUsername(raw: string): Promise<SetUsernameResult> {
  const current = await getUsername();
  const status = await getUsernameChangeStatus();

  if (!isValidUsernameDraft(raw)) {
    return { ok: false, reason: "invalid", username: current, status };
  }

  const next = normalizeUsername(raw);

  if (next === current) {
    return { ok: false, reason: "unchanged", username: current, status };
  }

  if (!status.canChange) {
    return { ok: false, reason: "limit", username: current, status };
  }

  if (next === DEFAULT_USERNAME) {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } else {
    await AsyncStorage.setItem(STORAGE_KEY, next);
  }

  const used = status.used + 1;
  await AsyncStorage.setItem(CHANGES_KEY, String(used));
  const nextStatus: UsernameChangeStatus = {
    used,
    remaining: Math.max(0, MAX_USERNAME_CHANGES - used),
    max: MAX_USERNAME_CHANGES,
    canChange: used < MAX_USERNAME_CHANGES,
  };

  return { ok: true, username: next, status: nextStatus };
}
