import { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

type TabRoute = {
  key: string;
  name: string;
  params?: object;
};

type TabBarProps = {
  state: {
    index: number;
    routes: TabRoute[];
  };
  emitter: {
    emit: (event: {
      type: string;
      target: string;
      canPreventDefault?: boolean;
    }) => { defaultPrevented: boolean };
  };
  navigateToTab: (routeKey: string) => void;
  insets: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
};

const LABELS: Record<string, string> = {
  index: "Discover",
  library: "Library",
  new: "New",
  bookmarks: "Bookmark",
  me: "Me",
};

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: "home-outline",
  library: "time-outline",
  bookmarks: "bookmark-outline",
  me: "person-outline",
};

const ICONS_FOCUSED: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: "home",
  library: "time",
  bookmarks: "bookmark",
  me: "person",
};

const ORDERED = ["index", "library", "new", "bookmarks", "me"];

export function TabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: TabBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          backgroundColor: colors.bg,
          borderTopWidth: 1,
          borderTopColor: colors.line,
          paddingTop: 8,
          paddingHorizontal: 4,
        },
        row: {
          flexDirection: "row",
          alignItems: "flex-end",
        },
        slot: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          paddingVertical: 6,
        },
        label: {
          color: colors.muted,
          fontSize: 10,
          fontWeight: "600",
        },
        newSlot: {
          width: 72,
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 2,
          height: 52,
        },
        newButton: {
          position: "absolute",
          bottom: 18,
          width: 52,
          height: 52,
          borderRadius: 999,
          backgroundColor: colors.accent,
          borderWidth: 3,
          borderColor: colors.bg,
          alignItems: "center",
          justifyContent: "center",
        },
        newButtonFocused: {
          borderColor: colors.text,
        },
      }),
    [colors]
  );

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.row}>
        {ORDERED.map((routeName) => {
          const route = state.routes.find((r) => r.name === routeName);
          if (!route) return <View key={routeName} style={styles.slot} />;

          const index = state.routes.findIndex((r) => r.key === route.key);
          const focused = state.index === index;

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          if (routeName === "new") {
            return (
              <View key={route.key} style={styles.newSlot}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: focused }}
                  accessibilityLabel="New"
                  onPress={onPress}
                  style={[styles.newButton, focused && styles.newButtonFocused]}
                >
                  <Ionicons name="add" size={28} color={colors.onAccent} />
                </Pressable>
                <Text style={styles.label}>New</Text>
              </View>
            );
          }

          const iconName = focused
            ? ICONS_FOCUSED[routeName]
            : ICONS[routeName];

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={LABELS[routeName]}
              onPress={onPress}
              style={styles.slot}
            >
              <Ionicons
                name={iconName}
                size={22}
                color={focused ? colors.accent : colors.muted}
              />
              <Text style={styles.label}>
                {LABELS[routeName] ?? routeName}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
