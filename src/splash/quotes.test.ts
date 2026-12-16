import { pickSplashQuote, weekdayName } from "./quotes";

describe("pickSplashQuote", () => {
  it("returns a non-empty string", () => {
    const q = pickSplashQuote({ date: new Date("2026-12-15T12:00:00") });
    expect(typeof q).toBe("string");
    expect(q.length).toBeGreaterThan(4);
  });

  it("is stable for the same calendar day and inputs", () => {
    const d1 = new Date("2026-12-15T08:00:00");
    const d2 = new Date("2026-12-15T22:00:00");
    expect(pickSplashQuote({ date: d1, gender: "male" })).toBe(
      pickSplashQuote({ date: d2, gender: "male" })
    );
  });

  it("returns gender greetings when set", () => {
    const date = new Date("2026-06-02T12:00:00");
    const q = pickSplashQuote({ date, gender: "other" });
    expect(q.length).toBeGreaterThan(4);
  });
});

describe("weekdayName", () => {
  it("names Monday", () => {
    expect(weekdayName(new Date("2026-12-14T12:00:00"))).toBe("Monday");
  });
});
