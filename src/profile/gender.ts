import AsyncStorage from "@react-native-async-storage/async-storage";

const GENDER_KEY = "jrtv.localGender";
const PROMPT_SEEN_KEY = "jrtv.genderPromptSeen";

export type Gender = "male" | "female" | "trans" | "other";

export const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "trans", label: "Trans" },
  { value: "other", label: "Other" },
];

export function genderLabel(value: Gender | null): string {
  if (!value) return "Not set";
  return GENDER_OPTIONS.find((o) => o.value === value)?.label ?? "Not set";
}

function parseGender(raw: string | null): Gender | null {
  if (
    raw === "male" ||
    raw === "female" ||
    raw === "trans" ||
    raw === "other"
  ) {
    return raw;
  }
  return null;
}

/** Device-local gender preference, or null if unset / skipped. */
export async function getGenderOrNull(): Promise<Gender | null> {
  try {
    const raw = await AsyncStorage.getItem(GENDER_KEY);
    return parseGender(raw);
  } catch {
    return null;
  }
}

export async function setGender(value: Gender): Promise<Gender> {
  await AsyncStorage.setItem(GENDER_KEY, value);
  await AsyncStorage.setItem(PROMPT_SEEN_KEY, "1");
  return value;
}

export async function clearGender(): Promise<void> {
  await AsyncStorage.removeItem(GENDER_KEY);
}

/** True after the viewer picked a gender or tapped Skip on the first-open sheet. */
export async function getGenderPromptSeen(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(PROMPT_SEEN_KEY)) === "1";
  } catch {
    return false;
  }
}

export async function setGenderPromptSeen(): Promise<void> {
  await AsyncStorage.setItem(PROMPT_SEEN_KEY, "1");
}
