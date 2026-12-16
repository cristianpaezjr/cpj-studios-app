import type { Gender } from "../profile/gender";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/** Neutral funny / warm lines by weekday. */
const NEUTRAL_BY_DAY: string[][] = [
  [
    "Sunday mode: blanket optional, story required.",
    "Rest day. Even the plot twists are napping.",
    "Soft Static energy. One chapter won't hurt.",
  ],
  [
    "Monday called. We sent it to voicemail and opened JRTV.",
    "New week, same chaos — press play anyway.",
    "Coffee first. Credits later.",
  ],
  [
    "Tuesday: professionally mid. Narratively excellent.",
    "If anyone needs you, you're in a cliffhanger.",
    "Plot armor on. Scroll responsibly.",
  ],
  [
    "Hump day. The only mountain today is this backlog.",
    "Wednesday: halfway to weekend, fully into this episode.",
    "Buffering life. Streaming stories.",
  ],
  [
    "Thursday night soft launch of your weekend personality.",
    "Almost Friday. Bribe yourself with one more episode.",
    "Side quests only until further notice.",
  ],
  [
    "Friday: main-character energy unlocked.",
    "Weekend DLC drops now. Enjoy the cutscene.",
    "No notes. Only vibes. And maybe spoilers.",
  ],
  [
    "Saturday: marathon clause activated.",
    "Schedule? Never heard of her. Open a title.",
    "Lounging is a production value.",
  ],
];

/** Funny / friendly greetings tuned lightly by gender — not stereotypes. */
const GENDER_GREETINGS: Record<Gender, string[]> = {
  male: [
    "What's good, king — got a title with your name on it.",
    "Sir, this is a Wendy's… just kidding. Welcome to JRTV.",
    "Bro moment secured. Pick something cinematic.",
    "Gentlemen prefer cliffhangers. We've got those.",
  ],
  female: [
    "Hey queen — the catalog curtsied when you opened the app.",
    "Main-character walk-in detected. Welcome back.",
    "Soft launch of your evening: one episode, no notes.",
    "Lady of the scroll — the next chapter awaits.",
  ],
  trans: [
    "Hey legend — you belong in every frame of this catalog.",
    "Trans and thriving and about to spoil yourself with a good story.",
    "Correct vibe identified. Loading something worthy.",
    "You rewrite the plot every day. We're just the soundtrack.",
  ],
  other: [
    "Hey you — undefined and iconic. Welcome in.",
    "No labels required. Just good stories and bad cliffhangers.",
    "Custom character slot filled. Press start.",
    "Whatever your vibe is today, the shelf flexes with it.",
  ],
};

function dayIndex(date: Date): number {
  return date.getDay();
}

/** Stable index for the calendar day (doesn't flicker on remount). */
export function daySalt(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return y * 10000 + m * 100 + d;
}

export function pickSplashQuote(opts?: {
  date?: Date;
  gender?: Gender | null;
}): string {
  const date = opts?.date ?? new Date();
  const gender = opts?.gender ?? null;
  const salt = daySalt(date);
  const lane = salt % 2;

  if (gender && lane === 1) {
    const greetings = GENDER_GREETINGS[gender];
    if (greetings.length) return greetings[salt % greetings.length]!;
  }

  const neutrals = NEUTRAL_BY_DAY[dayIndex(date)] ?? NEUTRAL_BY_DAY[0]!;
  return neutrals[salt % neutrals.length]!;
}

export function weekdayName(date: Date = new Date()): string {
  return WEEKDAYS[date.getDay()] ?? "Today";
}
