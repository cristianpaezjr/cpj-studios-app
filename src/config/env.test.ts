import { getEnv } from "./env";

describe("getEnv", () => {
  const oldUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const oldKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  afterEach(() => {
    process.env.EXPO_PUBLIC_SUPABASE_URL = oldUrl;
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = oldKey;
  });

  it("throws when supabase url missing", () => {
    delete process.env.EXPO_PUBLIC_SUPABASE_URL;
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = "key";
    expect(() => getEnv()).toThrow(/SUPABASE_URL/);
  });

  it("returns url and key when present", () => {
    process.env.EXPO_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = "anon";
    expect(getEnv()).toEqual({
      supabaseUrl: "https://example.supabase.co",
      supabaseAnonKey: "anon",
    });
  });
});
