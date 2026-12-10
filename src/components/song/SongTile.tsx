import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import { AppText } from "@/style/text";
import type { Song } from "@/types/Song";
import { Pressable, StyleSheet, View } from "react-native";
import SongArt from "./SongArt";
type Props = {
  song: Song;
  onMenuPress: (song: Song) => void;
};

export default function SongTile({ song, onMenuPress }: Props) {
  const t = useTheme();
  const { playSongs } = usePlayback();
  const artist = song.artist ? song.artist : "Unknown artist";
  const metadata = song.album ? `${artist} · ${song.album}` : artist;

  const play = () => playSongs([song]);

  return (
    <View style={styles.main}>
      <Pressable style={styles.song} onPress={play}>
        <SongArt uri={song.albumArt} />
        <View style={styles.details}>
          <AppText title numberOfLines={1}>
            {song.title}
          </AppText>
          <AppText numberOfLines={1} style={{ color: t.mutedText }}>
            {metadata}
          </AppText>
        </View>
      </Pressable>
      <Pressable onPress={() => onMenuPress(song)} style={styles.menu}>
        <AppIcon name="dots-vertical" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
  },
  song: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 16,
    paddingRight: 12,
    paddingVertical: 8,
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  menu: {
    width: 64,
    paddingRight: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
