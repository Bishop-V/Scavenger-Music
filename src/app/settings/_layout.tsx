import { Stack } from "expo-router";
import { useTheme } from "@/style/global";
import { useTypography } from "@/style/typography";
export default function RootLayout() {
  const t = useTheme();
  const typography = useTypography();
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
      <Stack.Screen
        name="index"
        options={{
          title: "Settings",
        }}
      />
      <Stack.Screen name="appearance" options={{ title: "Appearance" }} />
    </Stack>
  );
}
