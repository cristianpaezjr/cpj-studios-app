import { Linking, Platform } from "react-native";
import Constants from "expo-constants";

/** Studio inbox for JRTV bug reports and support. */
export const SUPPORT_EMAIL = "contactme@cristianpaezjrstudios.com";

export type BugReportDraft = {
  whatHappened?: string;
  whereInApp?: string;
};

function deviceLine(): string {
  return `Device: ${Platform.OS} ${String(Platform.Version)}`;
}

function appVersionLine(): string {
  const appVersion =
    Constants.expoConfig?.version ?? Constants.nativeAppVersion ?? "unknown";
  return `App version: ${appVersion}`;
}

export function buildBugReportMailto(draft?: BugReportDraft): string {
  const subject = encodeURIComponent("JRTV — Spotted a Bug");
  const what = draft?.whatHappened?.trim() || "";
  const where = draft?.whereInApp?.trim() || "";
  const body = encodeURIComponent(
    [
      "What happened?",
      what || "",
      "",
      "Where in the app (screen / steps)?",
      where || "",
      "",
      deviceLine(),
      appVersionLine(),
      "",
    ].join("\n")
  );
  return `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
}

export async function openBugReportMailto(draft?: BugReportDraft): Promise<void> {
  const url = buildBugReportMailto(draft);
  try {
    const can = await Linking.canOpenURL(url);
    if (can) {
      await Linking.openURL(url);
      return;
    }
  } catch {
    // fall through
  }
  await Linking.openURL(url).catch(() => undefined);
}

/** @deprecated Prefer BugReportSheet; kept for one-shot mailto. */
export async function openBugReport(): Promise<void> {
  await openBugReportMailto();
}
