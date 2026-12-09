import { ScrollView } from "react-native";
import { useRouter } from "expo-router";
import type { ComponentProps } from "react";
import { useTheme } from "@/style/global";
import SettingsElement from "@/components/settings/SettingsElement";

export default function Settings() {
  const router = useRouter();
  const t = useTheme();

  const SettingsArray: ComponentProps<typeof SettingsElement>[] = [
    {
      onPress: () => router.navigate("/settings/library"),
      icon: "folder-music",
      title: "Library",
      description: "Settings for your music library.",
    },
    {
      onPress: () => router.navigate("/settings/appearance"),
      icon: "palette",
      title: "Theme",
      description: "Choose the app theme.",
    },
  ];

  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      {SettingsArray.map((item) => (
        <SettingsElement key={item.title} {...item} />
      ))}
    </ScrollView>
  );
}
