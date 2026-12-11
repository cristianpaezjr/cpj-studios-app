import { Tabs } from "expo-router";
import { TabBar } from "@/src/components/TabBar";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...(props as any)} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Discover" }} />
      <Tabs.Screen name="library" options={{ title: "Library" }} />
      <Tabs.Screen name="new" options={{ title: "New" }} />
      <Tabs.Screen name="socials" options={{ title: "Socials" }} />
      <Tabs.Screen name="bookmarks" options={{ title: "Bookmark" }} />
    </Tabs>
  );
}
