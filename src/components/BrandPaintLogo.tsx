import { useEffect, useRef, type ComponentType, type ReactElement, type ReactNode } from "react";
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import RNMaskedView from "@react-native-masked-view/masked-view";
import Animated, {
  Easing,
  cancelAnimation,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const LOGO = require("../../assets/brand/jrtv-wordmark-white.png");
/** White rain-drip silhouette — used as MaskedView mask so paint sits on letterforms. */
const DRIP_MASK = require("../../assets/brand/paint-drip-mask.png");

const MaskedView = RNMaskedView as unknown as ComponentType<{
  style?: StyleProp<ViewStyle>;
  maskElement: ReactElement;
  children?: ReactNode;
}>;

type Props = {
  height?: number;
  playing?: boolean;
  loop?: boolean;
  onFinished?: () => void;
  durationMs?: number;
  baseColor?: string;
  paintColor?: string;
};

/**
 * Repaints the logo glyphs top→bottom. The leading edge is a rain-drip mask
 * applied TO the letters (MaskedView), not a separate GIF over the logo.
 */
export function BrandPaintLogo({
  height = 56,
  playing = true,
  loop = false,
  onFinished,
  durationMs = 2800,
  baseColor = "#2A2A2E",
  paintColor = "#FFFFFF",
}: Props) {
  const width = Math.round(height * 3.2);
  const dripH = Math.round(height * 1.8);
  const progress = useSharedValue(0);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    if (!playing) {
      cancelAnimation(progress);
      progress.value = 0;
      return;
    }

    const notifyDone = () => {
      onFinishedRef.current?.();
    };

    progress.value = 0;
    const ease = Easing.bezier(0.4, 0.0, 0.2, 1);

    if (loop) {
      progress.value = withRepeat(
        withSequence(
          withTiming(1, { duration: durationMs, easing: ease }),
          withTiming(0, { duration: 0 })
        ),
        -1,
        false
      );
      return () => cancelAnimation(progress);
    }

    progress.value = withTiming(
      1,
      { duration: durationMs, easing: ease },
      (finished) => {
        if (finished) runOnJS(notifyDone)();
      }
    );
    return () => cancelAnimation(progress);
  }, [playing, loop, durationMs, progress]);

  // Mask starts fully above the logo, then settles so drips hang just past the bottom.
  const maskTravel = height + dripH;
  const maskStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: -maskTravel * (1 - progress.value),
      },
    ],
  }));

  return (
    <View
      style={{ width, height, overflow: "hidden" }}
      accessibilityLabel="JRTV Studios"
    >
      {/* Underpaint — same logo, dim */}
      <Image
        source={LOGO}
        style={[styles.layer, { width, height }]}
        resizeMode="contain"
        tintColor={baseColor}
      />

      {/* Paint layer: only visible through drip-shaped mask on the glyphs */}
      <MaskedView
        style={[styles.layer, { width, height }]}
        maskElement={
          <View style={{ width, height, backgroundColor: "transparent" }}>
            <Animated.View style={[{ width, position: "absolute", left: 0, top: 0 }, maskStyle]}>
              {/* Trailing solid so letters stay filled after the drip edge passes */}
              <View
                style={{
                  width,
                  height: height + 8,
                  backgroundColor: "#FFFFFF",
                }}
              />
              {/* Leading rain-drip edge — shapes the paint ON the letters */}
              <Image
                source={DRIP_MASK}
                style={{ width, height: dripH, marginTop: -4 }}
                resizeMode="stretch"
              />
            </Animated.View>
          </View>
        }
      >
        <Image
          source={LOGO}
          style={{ width, height }}
          resizeMode="contain"
          tintColor={paintColor}
        />
      </MaskedView>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: "absolute",
    left: 0,
    top: 0,
  },
});
