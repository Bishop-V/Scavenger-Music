import { useEffect } from "react";
import { Stack } from "expo-router";
import { useTheme, loadTheme } from "@/style/global";
import { FontProvider, useFontStyles } from "@/style/text";
import { PlaybackProvider } from "@/context/PlaybackContext";

export default function RootLayout() {
  return (
    <FontProvider>
      <PlaybackProvider>
        <RootNavigator />
      </PlaybackProvider>
    </FontProvider>
  );
}

function RootNavigator() {
  const t = useTheme();
  const fonts = useFontStyles();
  useEffect(() => {
    loadTheme();
  }, []);
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: t.bg },
        headerTitleStyle: fonts.title,
        headerTintColor: t.text,
        headerShadowVisible: false,
        statusBarStyle: t.isDark ? "light" : "dark",
        contentStyle: { backgroundColor: t.bg },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* https://docs.expo.dev/router/advanced/stack/#available-header-and-screen-options */}
      <Stack.Screen
        name="now-playing"
        options={{
          title: "Now Playing",
          presentation: "formSheet",
          sheetCornerRadius: 20,
          sheetAllowedDetents: [1],
          headerShown: false,
        }}
      />
    </Stack>
  );
}
