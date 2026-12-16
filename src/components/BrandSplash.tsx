import { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { BrandPaintLogo } from "@/src/components/BrandPaintLogo";
import { getGenderOrNull, type Gender } from "@/src/profile/gender";
import { pickSplashQuote } from "@/src/splash/quotes";

type Props = {
  onDone: () => void;
  minMs?: number;
};

const SPLASH_MS = 3000;

/**
 * ~3s cold-start splash: rain-drip paint over the wordmark + quote.
 */
export function BrandSplash({ onDone, minMs = SPLASH_MS }: Props) {
  const [gender, setGender] = useState<Gender | null>(null);
  const [dripDone, setDripDone] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);

  useEffect(() => {
    let alive = true;
    void getGenderOrNull().then((g) => {
      if (alive) setGender(g);
    });
    const t = setTimeout(() => setMinElapsed(true), minMs);
    const failsafe = setTimeout(() => {
      setDripDone(true);
      setMinElapsed(true);
    }, minMs + 1500);
    return () => {
      alive = false;
      clearTimeout(t);
      clearTimeout(failsafe);
    };
  }, [minMs]);

  useEffect(() => {
    if (dripDone && minElapsed) onDone();
  }, [dripDone, minElapsed, onDone]);

  const quote = useMemo(() => pickSplashQuote({ gender }), [gender]);

  return (
    <View style={styles.screen} accessibilityRole="progressbar">
      <View style={styles.column}>
        <BrandPaintLogo
          height={64}
          playing
          durationMs={Math.round(minMs * 0.92)}
          baseColor="#3A3A40"
          paintColor="#FFFFFF"
          onFinished={() => setDripDone(true)}
        />
        <Text style={styles.quote}>{quote}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    zIndex: 100,
  },
  column: {
    width: "100%",
    maxWidth: 280,
    alignItems: "center",
    flexDirection: "column",
  },
  quote: {
    marginTop: 28,
    width: "100%",
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 24,
    opacity: 0.92,
  },
});
