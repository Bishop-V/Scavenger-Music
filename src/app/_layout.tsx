import { useEffect } from "react";
import { Stack } from "expo-router";
import { useTheme, loadTheme } from "@/style/global";
import { TypographyProvider, useTypography } from "@/style/typography";

export default function RootLayout() {
  return (
    <TypographyProvider>
      <RootNavigator />
    </TypographyProvider>
  );
}

function RootNavigator() {
  const t = useTheme();
  const typography = useTypography();
  useEffect(() => {
    loadTheme();
  }, []);
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: t.bg },
        headerTitleStyle: typography.title,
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
