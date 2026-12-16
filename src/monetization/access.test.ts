jest.mock("./revenuecat", () => ({
  configureRevenueCat: jest.fn(async () => false),
  getPurchases: jest.fn(() => null),
  isRevenueCatConfigured: jest.fn(() => false),
  STUDIO_PASS_ENTITLEMENT: "studio_pass",
  CREW_PASS_ENTITLEMENT: "crew_pass",
  VIP_PASS_ENTITLEMENT: "vip_pass",
}));

jest.mock("@react-native-async-storage/async-storage", () => {
  let store: Record<string, string> = {};
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (k: string) => store[k] ?? null),
      setItem: jest.fn(async (k: string, v: string) => {
        store[k] = v;
      }),
    },
  };
});

import {
  passMeetsTier,
  requiredTierForTitle,
  evaluateTitleAccess,
} from "./access";
import type { Title } from "../types/content";

function title(partial: Partial<Title> & Pick<Title, "id">): Title {
  return {
    title: "T",
    type: "video",
    blurb: "",
    cover_url: "",
    featured: false,
    tags: [],
    published_at: "2026-01-01",
    is_free: false,
    ...partial,
  };
}

describe("requiredTierForTitle", () => {
  it("maps vip/crew tags", () => {
    expect(requiredTierForTitle(title({ id: "1", tags: ["vip"] }))).toBe(
      "vip"
    );
    expect(requiredTierForTitle(title({ id: "2", tags: ["crew"] }))).toBe(
      "crew"
    );
    expect(requiredTierForTitle(title({ id: "3", tags: ["drama"] }))).toBe(
      "fan"
    );
  });
});

describe("passMeetsTier", () => {
  it("ranks Fan < Crew < VIP", () => {
    expect(passMeetsTier("crew", "fan")).toBe(true);
    expect(passMeetsTier("crew", "vip")).toBe(false);
    expect(passMeetsTier("vip", "crew")).toBe(true);
  });
});

describe("evaluateTitleAccess", () => {
  it("allows free Fan-tier titles fully on Fan", async () => {
    const decision = await evaluateTitleAccess(
      title({ id: "free", is_free: true }),
      "fan"
    );
    expect(decision).toMatchObject({ allow: true, mode: "full" });
  });

  it("allows Crew titles for Crew pass", async () => {
    const decision = await evaluateTitleAccess(
      title({ id: "c", tags: ["crew"], is_free: false }),
      "crew"
    );
    expect(decision).toMatchObject({ allow: true, mode: "full" });
  });

  it("blocks VIP titles for Crew without preview path", async () => {
    const decision = await evaluateTitleAccess(
      title({ id: "v", tags: ["vip"], is_free: false }),
      "crew"
    );
    expect(decision.allow).toBe(false);
    if (!decision.allow) {
      expect(decision.requiredTier).toBe("vip");
    }
  });
});
