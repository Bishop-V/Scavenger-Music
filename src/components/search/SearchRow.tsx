import { useTheme } from "@/style/global";
import { RecentItem } from "@/types/RecentItem";
import { AppIcon } from "@/style/icon";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function SearchRow({ item }: { item: RecentItem }) {
  const t = useTheme();

  if (item.type === "song") {
    return (
      <View style={styles.row}>
        {item.song.albumArt ? (
          <Image
            source={{ uri: item.song.albumArt }}
            style={styles.thumbnail}
          />
        ) : (
          <View style={[styles.thumbnail, { backgroundColor: t.card }]}>
            <AppIcon name="music" color={t.mutedText} />
          </View>
        )}
        <View style={styles.textBox}>
          <Text style={{ color: t.text }}>{item.song.title}</Text>
          <Text style={{ color: t.mutedText }}>
            {item.song.artist} - {item.song.album}
          </Text>
        </View>
        <Pressable>
          <AppIcon name="dots-vertical" />
        </Pressable>
      </View>
    );
  }

  return <View style={styles.row}></View>;
}
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 6,
  },
  textBox: {
    flex: 1,
  },
  thumbnail: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
