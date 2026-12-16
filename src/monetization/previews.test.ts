import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  consumeFanPreview,
  getFanPreviewUsage,
} from "./previews";
import { FAN_MONTHLY_PREVIEW_LIMIT } from "./config";

jest.mock("@react-native-async-storage/async-storage", () => {
  let store: Record<string, string> = {};
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (k: string) => store[k] ?? null),
      setItem: jest.fn(async (k: string, v: string) => {
        store[k] = v;
      }),
      clear: jest.fn(async () => {
        store = {};
      }),
    },
  };
});

describe("fan previews", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("caps at monthly limit across titles", async () => {
    for (let i = 0; i < FAN_MONTHLY_PREVIEW_LIMIT; i++) {
      const r = await consumeFanPreview(`t${i}`);
      expect(r.ok).toBe(true);
    }
    const blocked = await consumeFanPreview("overflow");
    expect(blocked.ok).toBe(false);
    const usage = await getFanPreviewUsage();
    expect(usage.used).toBe(FAN_MONTHLY_PREVIEW_LIMIT);
    expect(usage.remaining).toBe(0);
  });

  it("is idempotent per title", async () => {
    expect((await consumeFanPreview("same")).ok).toBe(true);
    expect((await consumeFanPreview("same")).ok).toBe(true);
    expect((await getFanPreviewUsage()).used).toBe(1);
  });
});
