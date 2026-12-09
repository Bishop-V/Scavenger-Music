import type { Playlist } from "@/types/Playlist";
import type { Song } from "@/types/Song";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { addSongToPlaylist, getUserPlaylists } from "@/data/playlists";

type Props = {
  song: Song;
  onClose: () => void;
};

export default function PlaylistPickerModal({ song, onClose }: Props) {
  const t = useTheme();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  //Blocks users adding to all-songs
  useEffect(() => {
    let active = true;

    getUserPlaylists()
      .then((savedPlaylists) => {
        if (active) {
          setPlaylists(
            savedPlaylists.filter((playlist) => playlist.id !== "all-songs"),
          );
        }
      })
      .catch(console.error);

    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(playlist: Playlist) {
    if (playlist.songIds.includes(song.id)) {
      Alert.alert("Song already in playlist");
      return;
    }
    try {
      const newPlaylists = await addSongToPlaylist(playlist.id, song.id);
      if (newPlaylists === null) {
        Alert.alert("Playlist not found");
        return;
      }
      onClose();
    } catch {
      Alert.alert("Could not add song to playlist");
    }
  }

  return (
    <Modal transparent onRequestClose={onClose}>
      <View style={styles.main}>
        <View
          style={[
            styles.card,
            { backgroundColor: t.card, borderColor: t.cardBorder },
          ]}
        >
          <AppText title style={styles.modalTitle}>
            Add to a playlist:
          </AppText>

          {playlists.length === 0 ? (
            <AppText style={[styles.optionLabel, { color: t.mutedText }]}>
              No playlists yet.
            </AppText>
          ) : (
            <ScrollView style={styles.playlists}>
              {playlists.map((playlist) => (
                <Pressable
                  key={playlist.id}
                  style={styles.option}
                  onPress={() => handleAdd(playlist)}
                >
                  <AppText numberOfLines={1} style={styles.optionLabel}>
                    {playlist.title}
                  </AppText>
                </Pressable>
              ))}
            </ScrollView>
          )}

          <View style={styles.options}>
            <Pressable style={styles.button} onPress={onClose}>
              <AppText style={styles.buttonLabel}>Cancel</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.28)",
  },
  card: {
    width: "100%",
    maxWidth: 276,
    padding: 16,
    borderWidth: 1,
    borderRadius: 14,
    gap: 12,
  },
  modalTitle: {
    fontSize: 19,
  },
  playlists: {
    maxHeight: 320,
  },
  option: {
    minHeight: 44,
    justifyContent: "center",
  },
  optionLabel: {
    fontSize: 15,
  },
  options: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 6,
  },
  button: {
    minWidth: 68,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  buttonLabel: {
    fontSize: 14,
  },
});
