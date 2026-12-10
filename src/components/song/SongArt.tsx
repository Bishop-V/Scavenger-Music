import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import { Image, StyleSheet, View } from "react-native";

export default function SongArt({
  uri,
  size = 48,
}: {
  uri?: string;
  size?: number;
}) {
  const t = useTheme();

  if (uri) {
    return (
      <Image
        style={[styles.main, { width: size }]}
        resizeMode="cover"
        source={{ uri }}
      />
    );
  }
  return (
    <View
      style={[
        styles.main,
        styles.placeholder,
        { width: size, backgroundColor: t.card },
      ]}
    >
      <AppIcon name="music" size={size * 0.4} color={t.mutedText} />
    </View>
  );
}
const styles = StyleSheet.create({
  main: {
    aspectRatio: 1,
    borderRadius: 4,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
});
