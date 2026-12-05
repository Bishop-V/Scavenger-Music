import { Text, View, StyleSheet, ScrollView, Pressable } from "react-native";
import global, { useTheme } from "@/style/global";
import LibraryCard from "@/components/library/LibraryCard";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import getUserPlaylists from "@/data/playlists";
import type { Playlist } from "@/types/Playlist";
export default function Library() {
  const t = useTheme();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  // Reload saved playlists when switching to Library tab.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      getUserPlaylists()
        .then((savedPlaylists) => {
          if (active) setPlaylists(savedPlaylists);
        })
        .catch(console.error);

      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      {playlists.map((playlist) => (
        <LibraryCard
          key={playlist.id}
          icon={
            playlist.id === "all-songs"
              ? "music-accidental-sharp"
              : "playlist-music"
          }
          title={playlist.title}
          href={{
            pathname: "/playlist/[playlist]",
            params: { playlist: playlist.id },
          }}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
