import { Asset } from "expo-asset";
import { Image } from "react-native";

const PACK_ART = [
  require("../../assets/monetization/ticket-single.png"),
  require("../../assets/monetization/ticket-stack.png"),
  require("../../assets/monetization/ticket-pack-big.png"),
];

/** Decode ticket pack art once so Box Office sheets open without a blank flash. */
export async function preloadMonetizationArt(): Promise<void> {
  try {
    await Asset.loadAsync(PACK_ART);
    await Promise.all(
      PACK_ART.map(
        (src) =>
          new Promise<void>((resolve) => {
            const resolved = Image.resolveAssetSource(src);
            if (!resolved?.uri) {
              resolve();
              return;
            }
            Image.prefetch(resolved.uri).finally(() => resolve());
          })
      )
    );
  } catch {
    // Non-fatal — tiles still render, just may decode on first open.
  }
}
