import { Stack, useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import SongTile from "@/components/song/SongTile";
import PlayButton from "@/components/player/PlayButton";
import { usePlayback } from "@/context/PlaybackContext";
import {
  deletePlaylist,
  deleteSongFromPlaylist,
  getUserPlaylists,
} from "@/data/playlists";
import { getSongs } from "@/data/songs";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import PlayerPopup from "@/components/player/PlayerPopup";
import type { Song } from "@/types/Song";
import SongModal from "@/components/song/SongModal";

function PlaylistStatus() {
  const { status } = usePlayback();
  return (
    <View>
      <Text style={{ color: "white" }}>
        Track: {status.currentIndex + 1} / {status.trackCount}
      </Text>
      <Text style={{ color: "white" }}>
        Time: {status.currentTime}s / {status.duration}s
      </Text>
      <Text style={{ color: "white" }}>
        Playing: {status.playing ? "Yes" : "No"}
      </Text>
    </View>
  );
}

export default function PlaylistPage() {
  const t = useTheme();
  const { playlist } = useLocalSearchParams<{ playlist: string }>();

  //Users cannot edit/delete all-songs
  const canEdit = playlist !== "all-songs";

  const [title, setTitle] = useState("Playlist");
  const [songs, setSongs] = useState<Song[]>([]);
  const [menuSong, setMenuSong] = useState<Song | null>(null);

  async function handleDelete() {
    //Just in case
    if (!canEdit) return;

    try {
      const newPlaylist = await deletePlaylist(playlist);
      if (newPlaylist === null) {
        Alert.alert("Playlist not found");
        return;
      }
      router.back();
    } catch {
      Alert.alert("Could not delete playlist");
    }
  }

  async function handleRemoveSong(song: Song) {
    if (!canEdit) return;

    try {
      const newPlaylists = await deleteSongFromPlaylist(playlist, song.id);
      if (newPlaylists === null) {
        Alert.alert("Playlist not found");
        return;
      }
      setSongs(songs.filter((item) => item.id !== song.id));
      setMenuSong(null);
    } catch {
      Alert.alert("Could not remove song");
    }
  }

  // Load playlist and grab tracks in playlist song array order
  useEffect(() => {
    let active = true;

    Promise.all([getUserPlaylists(), getSongs()])
      .then(([playlists, songsById]) => {
        if (!active) return;

        const selected = playlists.find((item) => item.id === playlist);
        const tracks = (selected?.songIds ?? [])
          .map((id) => songsById[id])
          .filter((song): song is Song => song !== undefined);

        setTitle(selected?.title ?? "Playlist not found");
        setSongs(tracks);
      })
      .catch(console.error);

    return () => {
      active = false;
    };
  }, [playlist]);
  return (
    <View style={styles.main}>
      <Stack.Screen
        options={{
          title,
          headerStyle: { backgroundColor: t.sectionBg },
        }}
      />
      {menuSong && (
        <SongModal
          song={menuSong}
          onClose={() => setMenuSong(null)}
          onRemove={canEdit ? () => handleRemoveSong(menuSong) : undefined}
        />
      )}
      <ScrollView>
        <View style={[styles.controls, { backgroundColor: t.sectionBg }]}>
          <View style={styles.controlsLeft}>
            <PlayButton size={27} songs={songs} />
          </View>
          {canEdit && (
            <View style={styles.controlsRight}>
              <Pressable onPress={handleDelete}>
                <AppIcon size={27} name="trash-can" />
              </Pressable>
              <Pressable>
                <AppIcon size={27} name="pencil" />
              </Pressable>
            </View>
          )}
        </View>
        <View style={styles.songList}>
          {songs.map((song, index) => (
            <SongTile
              key={`${song.id}-${index}`}
              song={song}
              onMenuPress={setMenuSong}
            />
          ))}
        </View>
      </ScrollView>
      <PlaylistStatus />
      <PlayerPopup />
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  songList: {
    flex: 1,
    marginTop: 10,
  },
  controls: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 15,
    paddingTop: 10,
  },
  controlsLeft: {},
  controlsRight: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 20,
  },
  PlayButton: {},
});
