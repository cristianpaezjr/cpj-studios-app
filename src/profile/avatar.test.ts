import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearAvatar, getAvatarUri, setAvatarUri } from "./avatar";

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

const existsMap = new Map<string, boolean>();

jest.mock("expo-file-system", () => {
  class File {
    uri: string;
    constructor(...parts: unknown[]) {
      if (typeof parts[0] === "string" && parts.length === 1) {
        this.uri = parts[0] as string;
      } else {
        const name = String(parts[parts.length - 1]);
        this.uri = `file:///document/${name}`;
      }
    }
    get exists() {
      return existsMap.get(this.uri) ?? false;
    }
    async copy(dest: { uri: string }) {
      existsMap.set(dest.uri, true);
    }
    delete() {
      existsMap.delete(this.uri);
    }
  }
  return {
    File,
    Paths: { document: { uri: "file:///document/" } },
  };
});

beforeEach(async () => {
  existsMap.clear();
  await AsyncStorage.clear();
});

test("getAvatarUri returns null when unset", async () => {
  await expect(getAvatarUri()).resolves.toBeNull();
});

test("setAvatarUri stores path and getAvatarUri returns it when file exists", async () => {
  const uri = await setAvatarUri("file:///tmp/picked.jpg");
  expect(uri).toMatch(/profile-avatar/);
  await expect(getAvatarUri()).resolves.toBe(uri);
});

test("clearAvatar removes stored path", async () => {
  await setAvatarUri("file:///tmp/picked.jpg");
  await clearAvatar();
  await expect(getAvatarUri()).resolves.toBeNull();
});
