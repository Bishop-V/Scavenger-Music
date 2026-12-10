import PlayButton from "@/components/player/PlayButton";
import DeletePlaylistModal from "@/components/playlist/DeletePlaylistModal";
import EmptyPlaylistMessage from "@/components/playlist/EmptyMessage";
import SongModal from "@/components/song/SongModal";
import SongTile from "@/components/song/SongTile";
import {
  deletePlaylist,
  deleteSongFromPlaylist,
  getUserPlaylists,
} from "@/data/playlists";
import { getSongs } from "@/data/songs";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import type { Playlist } from "@/types/Playlist";
import type { Song } from "@/types/Song";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, View } from "react-native";

export default function PlaylistPage() {
  const t = useTheme();
  const { playlist } = useLocalSearchParams<{ playlist: string }>();

  //Users cannot edit/delete all-songs
  const canEdit = playlist !== "all-songs";

  const [title, setTitle] = useState("Playlist");
  const [songs, setSongs] = useState<Song[]>([]);
  const [menuSong, setMenuSong] = useState<Song | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(
    null,
  );
  const [songsLoaded, setSongsLoaded] = useState(false);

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
        setSelectedPlaylist(selected ?? null);
        setSongsLoaded(true);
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
      {deleteOpen && (
        <DeletePlaylistModal
          title={title}
          onClose={() => setDeleteOpen(false)}
          onDelete={handleDelete}
        />
      )}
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
            {songs.length === 0 ? (
              <Pressable
                style={styles.iconButton}
                onPress={() => Alert.alert("Playlist is empty")}
              >
                <AppIcon size={27} name="play" />
              </Pressable>
            ) : (
              selectedPlaylist && (
                <PlayButton size={27} songs={selectedPlaylist} />
              )
            )}
          </View>
          {canEdit && (
            <View style={styles.controlsRight}>
              <Pressable
                style={styles.iconButton}
                onPress={() => setDeleteOpen(true)}
              >
                <AppIcon size={27} name="trash-can" />
              </Pressable>
            </View>
          )}
        </View>
        <View style={styles.songList}>
          {songsLoaded && songs.length === 0 ? (
            <EmptyPlaylistMessage />
          ) : (
            songs.map((song, index) => (
              <SongTile
                key={`${song.id}-${index}`}
                song={song}
                onMenuPress={setMenuSong}
              />
            ))
          )}
        </View>
      </ScrollView>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingBottom: 15,
    paddingTop: 10,
  },
  controlsLeft: {},
  controlsRight: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 20,
  },
  iconButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
