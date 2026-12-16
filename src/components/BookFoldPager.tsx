import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AccessibilityInfo,
  Dimensions,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Easing,
  Extrapolation,
  ReduceMotion,
  cancelAnimation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../theme/ThemeContext";

const { width: SCREEN_W } = Dimensions.get("window");
const TURN_MS = 340;
const TURN_MS_REDUCED = 220;
const EDGE_W = Math.min(56, Math.round(SCREEN_W * 0.15));
const SWIPE_DIST = 56;
const SWIPE_VELOCITY = 650;

type Props = {
  pageIndex: number;
  pageCount: number;
  onPageIndexChange: (index: number) => void;
  renderPage: (index: number) => ReactNode;
};

type Turn = {
  from: number;
  to: number;
  dir: 1 | -1;
};

/**
 * Horizontal slide + swipe page turn.
 * Never resets progress while turn overlays are mounted (that snap caused the page flash).
 */
export function BookFoldPager({
  pageIndex,
  pageCount,
  onPageIndexChange,
  renderPage,
}: Props) {
  const { colors } = useTheme();
  const [turn, setTurn] = useState<Turn | null>(null);
  const [displayIndex, setDisplayIndex] = useState(pageIndex);
  const progress = useSharedValue(0);
  const dirSv = useSharedValue(1);
  const busyRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const pageCountRef = useRef(pageCount);
  const displayRef = useRef(displayIndex);
  const onChangeRef = useRef(onPageIndexChange);
  pageCountRef.current = pageCount;
  displayRef.current = displayIndex;
  onChangeRef.current = onPageIndexChange;

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((on) => {
        if (!alive) return;
        reduceMotionRef.current = on;
      })
      .catch(() => undefined);
    const sub = AccessibilityInfo.addEventListener?.(
      "reduceMotionChanged",
      (on: boolean) => {
        reduceMotionRef.current = on;
      }
    );
    return () => {
      alive = false;
      sub?.remove?.();
    };
  }, []);

  // Picker / external page jump
  useEffect(() => {
    if (busyRef.current) return;
    setTurn(null);
    setDisplayIndex(pageIndex);
    displayRef.current = pageIndex;
    progress.value = 0;
  }, [pageIndex, progress]);

  const commitTo = (to: number) => {
    // Settle base on destination first while overlays still cover the stage,
    // then drop overlays on the next frame so we never flash progress=1 leftovers
    // or a blank remount under a half-cleared turn.
    displayRef.current = to;
    setDisplayIndex(to);
    onChangeRef.current(to);
    requestAnimationFrame(() => {
      busyRef.current = false;
      setTurn(null);
      // Safe now — overlays are gone; next turn must start from 0.
      cancelAnimation(progress);
      progress.value = 0;
    });
  };

  const abortTurn = () => {
    busyRef.current = false;
    setTurn(null);
    cancelAnimation(progress);
    progress.value = 0;
  };

  useEffect(() => {
    if (!turn) return;

    busyRef.current = true;
    const ms = reduceMotionRef.current ? TURN_MS_REDUCED : TURN_MS;
    const target = turn.to;
    let cancelled = false;

    // progress/dir already primed in requestTurn before overlays mounted.
    const id = requestAnimationFrame(() => {
      if (cancelled) return;
      progress.value = withTiming(
        1,
        {
          duration: ms,
          easing: Easing.out(Easing.cubic),
          reduceMotion: ReduceMotion.Never,
        },
        (finished) => {
          if (finished) {
            runOnJS(commitTo)(target);
          } else {
            runOnJS(abortTurn)();
          }
        }
      );
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn]);

  const requestTurn = (dir: 1 | -1) => {
    if (busyRef.current) return;
    const from = displayRef.current;
    const to = from + dir;
    if (to < 0 || to >= pageCountRef.current) return;
    // Prime motion values BEFORE overlays mount. If progress were still 1 from
    // the last turn, the first paint would flash the destination page fully on-screen.
    cancelAnimation(progress);
    progress.value = 0;
    dirSv.value = dir;
    setTurn({ from, to, dir });
  };

  const onSwipeEnd = (translationX: number, velocityX: number) => {
    if (busyRef.current) return;
    if (translationX < -SWIPE_DIST || velocityX < -SWIPE_VELOCITY) {
      requestTurn(1);
    } else if (translationX > SWIPE_DIST || velocityX > SWIPE_VELOCITY) {
      requestTurn(-1);
    }
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-28, 28])
    .failOffsetY([-18, 18])
    .onEnd((e) => {
      runOnJS(onSwipeEnd)(e.translationX, e.velocityX);
    });

  const outgoingStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          progress.value,
          [0, 1],
          [0, -dirSv.value * SCREEN_W],
          Extrapolation.CLAMP
        ),
      },
    ],
    zIndex: 2,
  }));

  const incomingStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          progress.value,
          [0, 1],
          [dirSv.value * SCREEN_W, 0],
          Extrapolation.CLAMP
        ),
      },
    ],
    zIndex: 1,
  }));

  const styles = StyleSheet.create({
    stage: {
      flex: 1,
      minHeight: 0,
      backgroundColor: colors.bg,
      overflow: "hidden",
    },
    read: {
      flex: 1,
      minHeight: 0,
      minWidth: 0,
    },
    readHidden: {
      opacity: 0,
    },
    layer: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.bg,
    },
    edges: {
      ...StyleSheet.absoluteFill,
      flexDirection: "row",
      justifyContent: "space-between",
      zIndex: 40,
    },
    edge: {
      width: EDGE_W,
      height: "100%",
    },
  });

  const busy = turn !== null;
  const canBack = displayIndex > 0;
  const canForward = displayIndex < pageCount - 1;

  return (
    <GestureDetector gesture={pan}>
      <View
        style={styles.stage}
        accessibilityLabel="Book pages, swipe or tap edges to turn"
      >
        {/* Settled page. Hidden while turning so only the slide layers are visible. */}
        <View
          style={[styles.read, busy ? styles.readHidden : null]}
          pointerEvents={busy ? "none" : "auto"}
        >
          {renderPage(displayIndex)}
        </View>

        {turn ? (
          <>
            <Animated.View
              style={[styles.layer, incomingStyle]}
              pointerEvents="none"
            >
              {renderPage(turn.to)}
            </Animated.View>
            <Animated.View
              style={[styles.layer, outgoingStyle]}
              pointerEvents="none"
            >
              {renderPage(turn.from)}
            </Animated.View>
          </>
        ) : null}

        <View style={styles.edges} pointerEvents="box-none">
          <Pressable
            style={styles.edge}
            disabled={busy || !canBack}
            onPress={() => requestTurn(-1)}
            accessibilityRole="button"
            accessibilityLabel="Previous page"
          />
          <Pressable
            style={styles.edge}
            disabled={busy || !canForward}
            onPress={() => requestTurn(1)}
            accessibilityRole="button"
            accessibilityLabel="Next page"
          />
        </View>
      </View>
    </GestureDetector>
  );
}
