import { Stack } from "expo-router";
import { useTheme } from "@/style/global";
import { useFontStyles } from "@/style/text";

export default function LibraryLayout() {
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
      <Stack.Screen name="index" options={{ title: "Library" }} />
      <Stack.Screen name="playlist/[playlist]" />
    </Stack>
  );
}
