import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import { AppText } from "@/style/text";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

export default function WelcomeMessage() {
  const t = useTheme();

  return (
    <View style={styles.main}>
      <AppIcon name="folder-music" size={64} color={t.mutedText} />
      <AppText title style={styles.title}>
        Welcome to Scavenger Music
      </AppText>
      <AppText style={[styles.text, { color: t.mutedText }]}>
        Choose the music folder to get started.
      </AppText>
      <Pressable
        style={[styles.button, { backgroundColor: t.primary }]}
        onPress={() =>
          router.navigate("/settings/library", { withAnchor: true })
        }
      >
        <AppText title style={{ color: t.bg }}>
          Choose music folder
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  main: { alignItems: "center", marginTop: 80, gap: 12, paddingHorizontal: 24 },
  title: { fontSize: 22, textAlign: "center" },
  text: { fontSize: 15, textAlign: "center" },
  button: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 99,
  },
});
