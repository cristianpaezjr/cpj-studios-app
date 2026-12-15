import { Platform } from "react-native";
import Constants from "expo-constants";
import { getSupabase } from "../lib/supabase";

export type DevNoteKind = "bug" | "update";
export type DevNoteStatus = "open" | "in_progress" | "done";

export type DevNote = {
  id: string;
  kind: DevNoteKind;
  title: string;
  body: string;
  where_in_app: string | null;
  status: DevNoteStatus;
  platform: string | null;
  app_version: string | null;
  created_at: string;
};

export type SubmitBugInput = {
  whatHappened: string;
  whereInApp?: string;
};

function appVersion(): string {
  return (
    Constants.expoConfig?.version ??
    Constants.nativeAppVersion ??
    "unknown"
  );
}

export async function fetchDevNotes(kind: DevNoteKind): Promise<DevNote[]> {
  const { data, error } = await getSupabase()
    .from("dev_notes")
    .select("*")
    .eq("kind", kind)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;
  return (data ?? []) as DevNote[];
}

/** File a bug to Supabase (server tracker). */
export async function submitBugReport(
  input: SubmitBugInput
): Promise<DevNote> {
  const what = input.whatHappened.trim();
  if (!what) throw new Error("Describe what happened");

  const title =
    what.length > 72 ? `${what.slice(0, 69).trimEnd()}…` : what;

  const { data, error } = await getSupabase()
    .from("dev_notes")
    .insert({
      kind: "bug",
      title,
      body: what,
      where_in_app: input.whereInApp?.trim() || null,
      status: "open",
      platform: `${Platform.OS} ${String(Platform.Version)}`,
      app_version: appVersion(),
    })
    .select("*")
    .single();

  if (error) throw error;
  return data as DevNote;
}

export function statusLabel(status: DevNoteStatus): string {
  switch (status) {
    case "in_progress":
      return "In progress";
    case "done":
      return "Done";
    default:
      return "Open";
  }
}

export function formatNoteDate(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "";
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(ms));
  } catch {
    return iso.slice(0, 10);
  }
}
