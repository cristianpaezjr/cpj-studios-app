import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DEFAULT_USERNAME,
  MAX_USERNAME_CHANGES,
  formatUsername,
  getUsername,
  getUsernameChangeStatus,
  isValidUsernameDraft,
  normalizeUsername,
  setUsername,
} from "./username";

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

test("getUsername returns default when unset", async () => {
  await expect(getUsername()).resolves.toBe(DEFAULT_USERNAME);
});

test("setUsername persists normalized handle", async () => {
  const result = await setUsername("@Chris_TV");
  expect(result).toMatchObject({ ok: true, username: "chris_tv" });
  await expect(getUsername()).resolves.toBe("chris_tv");
  expect(formatUsername("chris_tv")).toBe("@chris_tv");
});

test("invalid drafts are rejected without counting a change", async () => {
  await setUsername("ok_name");
  const before = await getUsernameChangeStatus();
  const bad = await setUsername("ab");
  expect(bad.ok).toBe(false);
  if (!bad.ok) expect(bad.reason).toBe("invalid");
  await expect(getUsername()).resolves.toBe("ok_name");
  await expect(getUsernameChangeStatus()).resolves.toEqual(before);
  expect(isValidUsernameDraft("ab")).toBe(false);
  expect(isValidUsernameDraft("good_handle")).toBe(true);
});

test("caps username changes at MAX_USERNAME_CHANGES", async () => {
  for (let i = 0; i < MAX_USERNAME_CHANGES; i += 1) {
    const r = await setUsername(`user_${i}`);
    expect(r.ok).toBe(true);
  }
  const blocked = await setUsername("one_more");
  expect(blocked.ok).toBe(false);
  if (!blocked.ok) expect(blocked.reason).toBe("limit");
  const status = await getUsernameChangeStatus();
  expect(status.remaining).toBe(0);
  expect(status.canChange).toBe(false);
});

test("normalizeUsername strips junk and lowercases", () => {
  expect(normalizeUsername(" @Hello-World!! ")).toBe("helloworld");
});
