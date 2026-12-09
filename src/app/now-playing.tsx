import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import { AppText } from "@/style/text";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

export default function NowPlaying() {
  const t = useTheme();

  return (
    <View style={[styles.main, { backgroundColor: t.sectionBg }]}>
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <AppIcon name="chevron-down" size={28} />
        </Pressable>
      </View>
      <View style={styles.player}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    display: "flex",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },
  player: {
    justifyContent: "center",
    display: "flex",
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
