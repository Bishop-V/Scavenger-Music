import { Pressable, StyleSheet } from "react-native";
import { AppIcon } from "@/style/icon";
import { usePlayback } from "@/context/PlaybackContext";
import type { Song } from "@/types/Song";
import type { Playlist } from "@/types/Playlist";

type Props = {
  songs?: Song | Song[] | Playlist;
  size?: number;
};

//Takes either a song, playlist, or an array of songs.
export default function PlayButton({ size, songs }: Props) {
  const { togglePlay, status, playSongs, playlistId } = usePlayback();

  const isCurrent =
    !songs ||
    (!Array.isArray(songs) && "songIds" in songs && songs.id === playlistId);

  function handlePress() {
    if (isCurrent) {
      togglePlay();
      return;
    }

    if (!Array.isArray(songs) && !("songIds" in songs)) {
      playSongs([songs]);
    } else {
      playSongs(songs);
    }
  }

  return (
    <Pressable style={styles.button} onPress={() => handlePress()}>
      <AppIcon
        name={isCurrent && status.playing ? "pause" : "play"}
        size={size}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
