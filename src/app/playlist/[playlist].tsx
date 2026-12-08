import SongTile from "@/components/playlist/SongTile";
import getUserPlaylists from "@/data/playlists";
import { getSongs } from "@/data/songs";
import type { Song } from "@/types/Song";
import { useAudioPlaylist, useAudioPlaylistStatus } from "expo-audio";
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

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
  },
  PlayButton: {},
});
