import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import SongTile from "@/components/playlist/SongTile";
import getUserPlaylists from "@/data/playlists";
import { getSongs } from "@/data/songs";
import type { Song } from "@/types/Song";

export default function PlaylistPage() {
  const { playlist } = useLocalSearchParams<{ playlist: string }>();
  const [title, setTitle] = useState("Playlist");
  const [songs, setSongs] = useState<Song[]>([]);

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
      <Stack.Screen options={{ title }} />
      <ScrollView style={styles.songList}>
        {songs.map((song, index) => (
          <SongTile key={`${song.id}-${index}`} song={song} />
        ))}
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
  },
});
