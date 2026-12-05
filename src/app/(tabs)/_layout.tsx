import { BottomTabBar } from "expo-router/js-tabs";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import global, { useTheme } from "@/style/global";
import { useFontStyles } from "@/style/text";
import { HomeHeaderRight } from "@/components/header/HomeHeaderRight";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import PlayerPopup from "@/components/player-popup/PlayerPopup";
export default function TabLayout() {
  const t = useTheme();
  const fonts = useFontStyles();
  const focusHighlight = { backgroundColor: t.primarySubtle };
  return (
    <Tabs
      tabBar={(props) => (
        <View>
          <PlayerPopup />
          <BottomTabBar {...props} />
        </View>
      )}
      screenOptions={{
        tabBarActiveTintColor: t.primary,
        tabBarInactiveTintColor: t.mutedText,
        tabBarLabelStyle: fonts.body,
        headerStatusBarHeight: 20,
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: t.bg,
          borderTopColor: t.cardBorder,
          borderTopWidth: 0.2,
          justifyContent: "center",
          height: 75,
        },
        headerStyle: { backgroundColor: t.bg },
        sceneStyle: { paddingHorizontal: 16, backgroundColor: t.bg },
        headerTitleStyle: {
          ...fonts.title,
          color: t.text,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          // headerTitle: () => <HomeHeaderTitle />,
          //
          headerRight: () => <HomeHeaderRight />,

          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.focusPill, focused && focusHighlight]}>
              <MaterialCommunityIcons
                name={"home"}
                style={global.icon}
                color={color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: "Library",
          // headerTitle: () => <HomeHeaderTitle />,
          //
          //headerRight: () => <LibraryHeaderRight />,

          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.focusPill, focused && focusHighlight]}>
              <MaterialCommunityIcons
                name={"minidisc"}
                style={global.icon}
                color={color}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerTitle: "",
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.focusPill, focused && focusHighlight]}>
              <MaterialCommunityIcons
                name={"magnify"}
                style={global.icon}
                color={color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="play"
        options={{
          title: "play",
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.focusPill, focused && styles.focusHighlight]}>
              <MaterialCommunityIcons
                name={"magnify"}
                style={global.icon}
                color={color}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  focusPill: {
    width: 60,
    height: 30,
    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
  },
});
