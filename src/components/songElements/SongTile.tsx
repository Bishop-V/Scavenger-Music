import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import type { Song } from "@/types/Song";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, View } from "react-native";

type Props = {
  song: Song;
  onMenuPress?: () => void;
};

export default function SongTile({ song, onMenuPress }: Props) {
  const { title, artist, album, albumArt } = song;
  const t = useTheme();
  const subtitle = [artist, album].join(" • ");

  return (
    <View style={styles.row}>
      <Image
        source={{ uri: albumArt }}
        style={styles.artwork}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <AppText style={styles.title}>{title}</AppText>
        {subtitle ? (
          <AppText style={[styles.subtitle, { color: t.mutedText }]}>
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`More options for ${title}`}
        disabled={!onMenuPress}
        onPress={onMenuPress}
        style={styles.menu}
      >
        <MaterialCommunityIcons
          name="dots-horizontal"
          size={22}
          color={t.mutedText}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  artwork: {
    width: 48,
    height: 48,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  title: {
    fontSize: 17,
  },
  subtitle: {
    fontSize: 14,
  },
  menu: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
