import { Linking, Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";

/** Open https links reliably (WebBrowser with Linking fallback). */
export async function openExternalUrl(url: string): Promise<void> {
  const trimmed = url.trim();
  if (!trimmed) return;

  try {
    if (Platform.OS === "web") {
      if (typeof window !== "undefined") {
        window.open(trimmed, "_blank", "noopener,noreferrer");
      }
      return;
    }
    await WebBrowser.openBrowserAsync(trimmed, {
      presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
      controlsColor: "#89CFF0",
    });
  } catch {
    const can = await Linking.canOpenURL(trimmed).catch(() => false);
    if (can) {
      await Linking.openURL(trimmed);
      return;
    }
    await Linking.openURL(trimmed).catch(() => undefined);
  }
}
