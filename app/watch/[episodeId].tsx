import { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useVideoPlayer, VideoView } from "expo-video";
import YoutubePlayer from "react-native-youtube-iframe";
import { trackContentOpen } from "@/src/analytics/track";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { fetchEpisode, storagePublicUrl } from "@/src/catalog/queries";
import { setProgress } from "@/src/library/storage";
import type { Episode } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

function StoragePlayer({
  uri,
  onProgressMs,
  videoStyle,
}: {
  uri: string;
  onProgressMs: (ms: number) => void;
  videoStyle: object;
}) {
  const player = useVideoPlayer(uri, (instance) => {
    instance.loop = false;
    instance.play();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      onProgressMs(Math.floor((player.currentTime ?? 0) * 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [player, onProgressMs]);

  return (
    <VideoView
      player={player}
      style={videoStyle}
      nativeControls
      contentFit="contain"
      fullscreenOptions={{ enable: true }}
    />
  );
}

export default function WatchScreen() {
  const { episodeId } = useLocalSearchParams<{ episodeId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
        back: { alignSelf: "flex-start", marginBottom: 12 },
        backText: { color: colors.accent, fontWeight: "700" },
        playerWrap: { gap: 12 },
        title: { color: colors.text, fontSize: 18, fontWeight: "700" },
        video: { width: "100%", height: 220, backgroundColor: "#000" },
        missing: { color: colors.muted },
      }),
    [colors]
  );
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const positionRef = useRef(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!episodeId) return;
      setLoading(true);
      try {
        const next = await fetchEpisode(episodeId);
        if (!alive) return;
        if (!next) {
          setError("Episode not found");
          return;
        }
        setEpisode(next);
        trackContentOpen({
          event: "episode_open",
          titleId: next.title_id,
          episodeId: next.id,
        });
      } catch (e) {
        if (alive) {
          setError(e instanceof Error ? e.message : "Failed to load episode");
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [episodeId]);

  useEffect(() => {
    return () => {
      if (episode) {
        void setProgress(episode.title_id, {
          kind: "video",
          episodeId: episode.id,
          positionMs: positionRef.current,
        });
      }
    };
  }, [episode]);

  const storageUri =
    episode?.source === "storage" && episode.storage_path
      ? storagePublicUrl("videos", episode.storage_path)
      : null;

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      {loading ? <ActivityIndicator color={colors.accent} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {episode ? (
        <View style={styles.playerWrap}>
          <Text style={styles.title}>{episode.name}</Text>
          {episode.source === "youtube" && episode.youtube_id ? (
            <YoutubePlayer
              height={220}
              play
              videoId={episode.youtube_id}
              onChangeState={(state: string) => {
                if (state === "ended") positionRef.current = 0;
              }}
            />
          ) : storageUri ? (
            <StoragePlayer
              uri={storageUri}
              videoStyle={styles.video}
              onProgressMs={(ms) => {
                positionRef.current = ms;
              }}
            />
          ) : (
            <Text style={styles.missing}>
              This episode is missing a playable source.
            </Text>
          )}
        </View>
      ) : null}
    </View>
  );
}
