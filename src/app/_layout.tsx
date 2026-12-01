import { useEffect } from "react";
import { Stack } from "expo-router";
import { useTheme, loadTheme } from "@/style/global";
import { FontProvider, useFontStyles } from "@/style/text";

export default function RootLayout() {
  return (
    <FontProvider>
      <RootNavigator />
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
        contentStyle: { backgroundColor: t.bg },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="settings"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
