import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { BrandPaintLogo } from "@/src/components/BrandPaintLogo";
import { useTheme } from "@/src/theme/ThemeContext";

type Props = {
  delayMs?: number;
  active: boolean;
  height?: number;
};

/**
 * Short waits: spinner. After delay: looping top→bottom logo repaint.
 */
export function BrandLoader({
  active,
  delayMs = 1000,
  height = 40,
}: Props) {
  const { colors, mode } = useTheme();
  const [showPaint, setShowPaint] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowPaint(false);
      return;
    }
    const t = setTimeout(() => setShowPaint(true), delayMs);
    return () => clearTimeout(t);
  }, [active, delayMs]);

  if (!active) return null;

  if (!showPaint) {
    return (
      <ActivityIndicator
        color={colors.accent}
        style={{ marginTop: 24 }}
        accessibilityLabel="Loading"
      />
    );
  }

  return (
    <View style={styles.wrap} accessibilityLabel="Loading">
      <BrandPaintLogo
        height={height}
        playing
        loop
        durationMs={1200}
        baseColor={mode === "light" ? "#C8C8CC" : "#3A3A40"}
        paintColor={mode === "light" ? "#111114" : "#FFFFFF"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    paddingVertical: 12,
  },
});
