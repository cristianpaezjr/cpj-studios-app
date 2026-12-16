import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  genderLabel,
  getGenderOrNull,
  getGenderPromptSeen,
  setGender,
  setGenderPromptSeen,
} from "./gender";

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

describe("gender", () => {
  it("starts unset", async () => {
    expect(await getGenderOrNull()).toBeNull();
    expect(await getGenderPromptSeen()).toBe(false);
    expect(genderLabel(null)).toBe("Not set");
  });

  it("persists gender and marks prompt seen", async () => {
    await setGender("female");
    expect(await getGenderOrNull()).toBe("female");
    expect(await getGenderPromptSeen()).toBe(true);
    expect(genderLabel("female")).toBe("Female");
  });

  it("records skip without gender", async () => {
    await setGenderPromptSeen();
    expect(await getGenderOrNull()).toBeNull();
    expect(await getGenderPromptSeen()).toBe(true);
  });
});
