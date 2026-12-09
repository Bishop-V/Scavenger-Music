import { Image, StyleSheet, View } from "react-native";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";

export default function SongArt({ uri }: { uri?: string }) {
  const t = useTheme();

  if (uri) {
    return <Image style={styles.main} resizeMode="cover" source={{ uri }} />;
  }

  return (
    <View style={[styles.main, styles.placeholder, { backgroundColor: t.card }]}>
      <AppIcon name="music" color={t.mutedText} />
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    width: 48,
    aspectRatio: 1,
    borderRadius: 4,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
});
