import { Stack } from "expo-router";
import { useTheme } from "@/style/global";
import { useFontStyles } from "@/style/text";

export const unstable_settings = {
  anchor: "index",
};

export default function RootLayout() {
  const t = useTheme();
  const fonts = useFontStyles();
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
      <Stack.Screen
        name="index"
        options={{
          title: "Settings",
        }}
      />
      <Stack.Screen name="appearance" options={{ title: "Appearance" }} />
      <Stack.Screen name="library" options={{ title: "Library" }} />
    </Stack>
  );
}
