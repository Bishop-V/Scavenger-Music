import { useAudioPlaylist, useAudioPlaylistStatus } from "expo-audio";
import { Stack, useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import SongTile from "@/components/playlist/SongTile";
import PlayButton from "@/components/song-elements/PlayButton";
import getUserPlaylists, { deletePlaylist } from "@/data/playlists";
import { getSongs } from "@/data/songs";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import type { Song } from "@/types/Song";

function PlaylistPlayer({ songIds }: { songIds: string[] }) {
  const playlist = useAudioPlaylist({
    sources: songIds.map((songId) => ({ uri: songId })),
  });
  const status = useAudioPlaylistStatus(playlist);
  return (
    <View>
      <Text style={{ color: "white" }}>
        Track {playlist.currentIndex + 1} of {playlist.trackCount}
      </Text>
      <Text style={{ color: "white" }}>
        Track: {status.currentIndex + 1} / {status.trackCount}
      </Text>
      <Text style={{ color: "white" }}>
        Time: {status.currentTime}s / {status.duration}s
      </Text>
      <Text style={{ color: "white" }}>
        Playing: {status.playing ? "Yes" : "No"}
      </Text>
      <Button title="Previous" onPress={() => playlist.previous()} />
      <Button
        title={playlist.playing ? "Pause" : "Play"}
        onPress={() => (playlist.playing ? playlist.pause() : playlist.play())}
      />
      <Button title="Next" onPress={() => playlist.next()} />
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
      <ScrollView>
        <View style={[styles.controls, { backgroundColor: t.sectionBg }]}>
          <View style={styles.controlsLeft}>
            <PlayButton size={27} />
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
            <SongTile key={`${song.id}-${index}`} song={song} />
          ))}
        </View>
      </ScrollView>
      <PlaylistPlayer songIds={songs.map((song) => song.id)} />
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
