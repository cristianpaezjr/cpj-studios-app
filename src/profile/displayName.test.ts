import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DEFAULT_DISPLAY_NAME,
  MAX_DISPLAY_NAME_CHANGES,
  getDisplayName,
  getNameChangeStatus,
  normalizeDisplayName,
  setDisplayName,
} from "./displayName";

jest.mock("@react-native-async-storage/async-storage", () => {
  let store: Record<string, string> = {};
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (key: string) => store[key] ?? null),
      setItem: jest.fn(async (key: string, value: string) => {
        store[key] = value;
      }),
      removeItem: jest.fn(async (key: string) => {
        delete store[key];
      }),
      clear: jest.fn(async () => {
        store = {};
      }),
    },
  };
});

beforeEach(async () => {
  await AsyncStorage.clear();
});

test("getDisplayName returns default when unset", async () => {
  await expect(getDisplayName()).resolves.toBe(DEFAULT_DISPLAY_NAME);
});

test("setDisplayName persists a custom name and counts a change", async () => {
  const result = await setDisplayName("  Chris  ");
  expect(result).toMatchObject({
    ok: true,
    name: "Chris",
    status: { used: 1, remaining: 2 },
  });
  await expect(getDisplayName()).resolves.toBe("Chris");
});

test("empty input falls back to default and counts when different", async () => {
  await setDisplayName("Chris");
  const result = await setDisplayName("   ");
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.name).toBe(DEFAULT_DISPLAY_NAME);
    expect(result.status.used).toBe(2);
  }
  await expect(getDisplayName()).resolves.toBe(DEFAULT_DISPLAY_NAME);
});

test("unchanged name does not consume a change", async () => {
  await setDisplayName("Chris");
  const again = await setDisplayName("Chris");
  expect(again).toMatchObject({
    ok: false,
    reason: "unchanged",
    status: { used: 1 },
  });
});

test("blocks after max changes", async () => {
  for (let i = 0; i < MAX_DISPLAY_NAME_CHANGES; i++) {
    const r = await setDisplayName(`Name ${i}`);
    expect(r.ok).toBe(true);
  }
  const blocked = await setDisplayName("Too many");
  expect(blocked).toMatchObject({
    ok: false,
    reason: "limit",
    name: `Name ${MAX_DISPLAY_NAME_CHANGES - 1}`,
    status: { used: MAX_DISPLAY_NAME_CHANGES, remaining: 0, canChange: false },
  });
  await expect(getNameChangeStatus()).resolves.toMatchObject({
    remaining: 0,
    canChange: false,
  });
});

test("normalizeDisplayName truncates long names", () => {
  const long = "a".repeat(50);
  expect(normalizeDisplayName(long).length).toBe(32);
});
