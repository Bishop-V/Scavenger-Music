import SearchBar from "@/components/search/SearchBar";
import SongTile from "@/components/song/SongTile";
import { usePlayback } from "@/context/PlaybackContext";
import { getSongs } from "@/data/songs";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import type { Song } from "@/types/Song";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import SongModal from "@/components/song/SongModal";

export default function Search() {
  const t = useTheme();
  const [search, setSearch] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [menuSong, setMenuSong] = useState<Song | null>(null);
  const { recentlyPlayed } = usePlayback();

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSongs()
        .then((songsById) => {
          if (active) setSongs(Object.values(songsById));
        })
        .catch(console.error);

      return () => {
        active = false;
      };
    }, []),
  );

  const input = search.toLowerCase();

  const searchResults = songs.filter((song) => {
    const text = [song.title, song.artist, song.album].join(" ").toLowerCase();
    return text.includes(input);
  });

  const recentlyPlayedSongs = recentlyPlayed
    .map((id) => songs.find((song) => song.id === id))
    .filter((song): song is Song => song !== undefined);

  return (
    <View style={[styles.main, { backgroundColor: t.bg }]}>
      <SearchBar value={search} onChangeText={setSearch} />
      {menuSong && (
        <SongModal song={menuSong} onClose={() => setMenuSong(null)} />
      )}
      <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
        {search === "" ? (
          <>
            <AppText style={[styles.heading, { color: t.mutedText }]}>
              Recently Played
            </AppText>
            {recentlyPlayedSongs.map((song) => (
              <SongTile key={song.id} song={song} onMenuPress={setMenuSong} />
            ))}
          </>
        ) : (
          <>
            <AppText style={[styles.heading, { color: t.mutedText }]}>
              Results
            </AppText>
            {searchResults.map((song) => (
              <SongTile key={song.id} song={song} onMenuPress={setMenuSong} />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  heading: {
    marginTop: 24,
  },
});
