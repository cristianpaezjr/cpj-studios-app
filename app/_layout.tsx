import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Bangers_400Regular } from "@expo-google-fonts/bangers";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { BrandSplash } from "@/src/components/BrandSplash";
import { GenderPromptSheet } from "@/src/components/GenderPromptSheet";
import { initializeAds } from "@/src/monetization/ads";
import { preloadMonetizationArt } from "@/src/monetization/preloadArt";
import { configureRevenueCat } from "@/src/monetization/revenuecat";
import {
  getGenderOrNull,
  getGenderPromptSeen,
} from "@/src/profile/gender";
import { ThemeProvider, useTheme } from "@/src/theme/ThemeContext";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  anchor: "(tabs)",
};

SplashScreen.preventAutoHideAsync();

function RootNavigator({ fontsReady }: { fontsReady: boolean }) {
  const { colors, mode } = useTheme();
  const [brandSplashDone, setBrandSplashDone] = useState(false);
  const [genderPromptOpen, setGenderPromptOpen] = useState(false);
  const [gateReady, setGateReady] = useState(false);

  useEffect(() => {
    if (fontsReady) {
      void SplashScreen.hideAsync();
      void initializeAds();
      void configureRevenueCat();
      void preloadMonetizationArt();
    }
  }, [fontsReady]);

  const onBrandSplashDone = useCallback(() => {
    setBrandSplashDone(true);
  }, []);

  useEffect(() => {
    if (!fontsReady || !brandSplashDone) return;
    let alive = true;
    (async () => {
      const [gender, promptSeen] = await Promise.all([
        getGenderOrNull(),
        getGenderPromptSeen(),
      ]);
      if (!alive) return;
      if (!gender && !promptSeen) {
        setGenderPromptOpen(true);
      } else {
        setGateReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [fontsReady, brandSplashDone]);

  const onGenderPromptDone = useCallback(() => {
    setGenderPromptOpen(false);
    setGateReady(true);
  }, []);

  if (!fontsReady) return null;

  return (
    <>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      {gateReady ? (
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="title/[id]" />
          <Stack.Screen name="watch/[episodeId]" />
          <Stack.Screen name="read/comic/[chapterId]" />
          <Stack.Screen
            name="read/book/[chapterId]"
            options={{
              gestureEnabled: false,
              fullScreenGestureEnabled: false,
            }}
          />
          <Stack.Screen name="legal/[doc]" />
          <Stack.Screen name="dev-updates" />
        </Stack>
      ) : (
        <View style={{ flex: 1, backgroundColor: "#000" }} />
      )}
      {!brandSplashDone ? <BrandSplash onDone={onBrandSplashDone} /> : null}
      <GenderPromptSheet
        visible={genderPromptOpen}
        onDone={onGenderPromptDone}
      />
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Bangers_400Regular,
  });

  const fontsReady = loaded || !!error;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <RootNavigator fontsReady={fontsReady} />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
