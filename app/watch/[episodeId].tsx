import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { useEvent, useEventListener } from "expo";
import { Text } from "@/src/theme/AppText";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useVideoPlayer, VideoView } from "expo-video";
import YoutubePlayer, {
  PLAYER_STATES,
  type YoutubeIframeRef,
} from "react-native-youtube-iframe";
import { trackContentOpen } from "@/src/analytics/track";
import { ErrorBanner } from "@/src/components/ErrorBanner";
import { fetchEpisode, storagePublicUrl } from "@/src/catalog/queries";
import { getProgress, setProgress } from "@/src/library/storage";
import type { Episode } from "@/src/types/content";
import { useTheme } from "@/src/theme/ThemeContext";

type PlayerChromeProps = {
  children: ReactNode;
  height: number;
  showSpinner: boolean;
  errorMessage: string | null;
  onRetry?: () => void;
  accentColor: string;
};

function PlayerChrome({
  children,
  height,
  showSpinner,
  errorMessage,
  onRetry,
  accentColor,
}: PlayerChromeProps) {
  return (
    <View style={{ width: "100%", gap: 8 }}>
      {errorMessage ? (
        <ErrorBanner message={errorMessage} onRetry={onRetry} />
      ) : null}
      <View style={{ width: "100%", height, backgroundColor: "#000" }}>
        {children}
        {showSpinner && !errorMessage ? (
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              {
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0,0,0,0.35)",
              },
            ]}
          >
            <ActivityIndicator color={accentColor} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

function YoutubeEpisodePlayer({
  videoId,
  height,
  initialPositionMs,
  onProgressMs,
  accentColor,
}: {
  videoId: string;
  height: number;
  initialPositionMs: number;
  onProgressMs: (ms: number) => void;
  accentColor: string;
}) {
  const playerRef = useRef<YoutubeIframeRef | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [buffering, setBuffering] = useState(true);
  const [playing, setPlaying] = useState(true);
  const didSeekRef = useRef(false);
  const startSeconds = Math.max(0, Math.floor(initialPositionMs / 1000));

  useEffect(() => {
    didSeekRef.current = false;
    setPlayerError(null);
    setBuffering(true);
    setPlaying(true);
  }, [videoId, reloadKey]);

  useEffect(() => {
    if (!playing || playerError) return;
    const timer = setInterval(() => {
      void playerRef.current?.getCurrentTime().then((seconds) => {
        if (typeof seconds === "number" && Number.isFinite(seconds)) {
          onProgressMs(Math.floor(seconds * 1000));
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [playing, playerError, onProgressMs, reloadKey]);

  const retry = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  return (
    <PlayerChrome
      height={height}
      showSpinner={buffering}
      errorMessage={playerError}
      onRetry={retry}
      accentColor={accentColor}
    >
      <YoutubePlayer
        key={`${videoId}-${reloadKey}`}
        ref={playerRef}
        height={height}
        play={playing && !playerError}
        videoId={videoId}
        forceAndroidAutoplay
        initialPlayerParams={
          startSeconds > 0
            ? { controls: true, start: startSeconds }
            : { controls: true }
        }
        webViewProps={{
          allowsInlineMediaPlayback: true,
          mediaPlaybackRequiresUserAction: false,
          setSupportMultipleWindows: false,
        }}
        onReady={() => {
          setBuffering(false);
          if (!didSeekRef.current && startSeconds > 0) {
            didSeekRef.current = true;
            playerRef.current?.seekTo(startSeconds, true);
          }
        }}
        onError={(err: string) => {
          setBuffering(false);
          setPlaying(false);
          setPlayerError(
            err.length > 0
              ? `Playback failed (${err}). Tap Retry.`
              : "Playback failed. Tap Retry."
          );
        }}
        onChangeState={(state: string) => {
          if (
            state === PLAYER_STATES.BUFFERING ||
            state === PLAYER_STATES.UNSTARTED
          ) {
            setBuffering(true);
          } else if (state === PLAYER_STATES.PLAYING) {
            setBuffering(false);
            setPlaying(true);
          } else if (state === PLAYER_STATES.PAUSED) {
            setBuffering(false);
            setPlaying(false);
          } else if (state === PLAYER_STATES.ENDED) {
            setBuffering(false);
            setPlaying(false);
            onProgressMs(0);
          }
        }}
      />
    </PlayerChrome>
  );
}

function StoragePlayer({
  uri,
  height,
  initialPositionMs,
  onProgressMs,
  accentColor,
}: {
  uri: string;
  height: number;
  initialPositionMs: number;
  onProgressMs: (ms: number) => void;
  accentColor: string;
}) {
  const [playerError, setPlayerError] = useState<string | null>(null);
  const didResumeRef = useRef(false);

  const player = useVideoPlayer(uri, (instance) => {
    instance.loop = false;
    instance.bufferOptions = {
      preferredForwardBufferDuration: 15,
      minBufferForPlayback: 2,
      prioritizeTimeOverSizeThreshold: true,
      waitsToMinimizeStalling: true,
    };
  });

  const statusPayload = useEvent(player, "statusChange", {
    status: player.status,
  });
  const status = statusPayload?.status ?? player.status;

  useEventListener(player, "statusChange", ({ status: next, error }) => {
    if (next === "error") {
      setPlayerError(
        error?.message
          ? `Playback failed (${error.message}). Tap Retry.`
          : "Playback failed. Tap Retry."
      );
      return;
    }
    if (next === "readyToPlay" && !didResumeRef.current) {
      didResumeRef.current = true;
      setPlayerError(null);
      if (initialPositionMs > 0) {
        player.currentTime = initialPositionMs / 1000;
      }
      player.play();
    }
    if (next === "loading") {
      setPlayerError(null);
    }
  });

  useEffect(() => {
    didResumeRef.current = false;
    setPlayerError(null);
  }, [uri]);

  useEffect(() => {
    const timer = setInterval(() => {
      onProgressMs(Math.floor((player.currentTime ?? 0) * 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [player, onProgressMs]);

  const retry = useCallback(() => {
    didResumeRef.current = false;
    setPlayerError(null);
    try {
      player.replace(uri);
    } catch {
      setPlayerError("Could not reload video. Tap Retry again.");
    }
  }, [player, uri]);

  return (
    <PlayerChrome
      height={height}
      showSpinner={status === "loading" || status === "idle"}
      errorMessage={playerError}
      onRetry={retry}
      accentColor={accentColor}
    >
      <VideoView
        player={player}
        style={{ width: "100%", height }}
        nativeControls
        contentFit="contain"
        fullscreenOptions={{ enable: true }}
      />
    </PlayerChrome>
  );
}

export default function WatchScreen() {
  const { episodeId } = useLocalSearchParams<{ episodeId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const { colors } = useTheme();
  const playerWidth = Math.max(280, windowWidth - 32);
  const playerHeight = Math.round((playerWidth * 9) / 16);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
        back: { alignSelf: "flex-start", marginBottom: 12 },
        backText: { color: colors.accent, fontWeight: "700" },
        playerWrap: { gap: 12 },
        title: { color: colors.text, fontSize: 18, fontWeight: "700" },
        missing: { color: colors.muted },
      }),
    [colors]
  );

  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [initialPositionMs, setInitialPositionMs] = useState(0);
  const [fetchKey, setFetchKey] = useState(0);
  const positionRef = useRef(0);

  const onProgressMs = useCallback((ms: number) => {
    positionRef.current = ms;
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!episodeId) return;
      setLoading(true);
      setError(null);
      setEpisode(null);
      setInitialPositionMs(0);
      positionRef.current = 0;
      try {
        const next = await fetchEpisode(episodeId);
        if (!alive) return;
        if (!next) {
          setError("Episode not found");
          return;
        }
        const saved = await getProgress(next.title_id);
        if (
          saved?.kind === "video" &&
          saved.episodeId === next.id &&
          saved.positionMs > 0
        ) {
          setInitialPositionMs(saved.positionMs);
          positionRef.current = saved.positionMs;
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
  }, [episodeId, fetchKey]);

  // Persist often so progress survives force-quit / offline use.
  useEffect(() => {
    if (!episode) return;
    const flush = () => {
      void setProgress(episode.title_id, {
        kind: "video",
        episodeId: episode.id,
        positionMs: positionRef.current,
      });
    };
    const timer = setInterval(flush, 5000);
    return () => {
      clearInterval(timer);
      flush();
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
      {error ? (
        <ErrorBanner
          message={error}
          onRetry={() => setFetchKey((k) => k + 1)}
        />
      ) : null}
      {episode ? (
        <View style={styles.playerWrap}>
          <Text style={styles.title}>{episode.name}</Text>
          {episode.source === "youtube" && episode.youtube_id ? (
            <YoutubeEpisodePlayer
              videoId={episode.youtube_id}
              height={playerHeight}
              initialPositionMs={initialPositionMs}
              onProgressMs={onProgressMs}
              accentColor={colors.accent}
            />
          ) : storageUri ? (
            <StoragePlayer
              uri={storageUri}
              height={playerHeight}
              initialPositionMs={initialPositionMs}
              onProgressMs={onProgressMs}
              accentColor={colors.accent}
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
