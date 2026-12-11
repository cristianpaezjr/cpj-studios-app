import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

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
  navigation: {
    emit: (event: {
      type: string;
      target: string;
      canPreventDefault: boolean;
    }) => { defaultPrevented: boolean };
    navigate: (name: string, params?: object) => void;
  };
};

const LABELS: Record<string, string> = {
  index: "Discover",
  library: "Library",
  new: "New",
  socials: "Socials",
  bookmarks: "Bookmark",
};

export function TabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const ordered = ["index", "library", "new", "socials", "bookmarks"];

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.row}>
        {ordered.map((routeName) => {
          const route = state.routes.find((r: TabRoute) => r.name === routeName);
          if (!route) return <View key={routeName} style={styles.slot} />;
          const index = state.routes.findIndex(
            (r: TabRoute) => r.key === route.key
          );
          const focused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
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
                  <Text style={styles.newLabel}>New</Text>
                </Pressable>
              </View>
            );
          }

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              onPress={onPress}
              style={styles.slot}
            >
              <Text style={[styles.label, focused && styles.labelFocused]}>
                {LABELS[routeName] ?? routeName}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 10,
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
    paddingVertical: 10,
  },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "600",
  },
  labelFocused: {
    color: colors.text,
  },
  newSlot: {
    width: 72,
    alignItems: "center",
    justifyContent: "flex-end",
    height: 44,
  },
  newButton: {
    position: "absolute",
    bottom: 0,
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: "#111114",
    alignItems: "center",
    justifyContent: "center",
  },
  newButtonFocused: {
    borderColor: colors.text,
  },
  newLabel: {
    color: "#111114",
    fontSize: 11,
    fontWeight: "800",
  },
});
