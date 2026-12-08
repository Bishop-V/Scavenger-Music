import { View, StyleSheet, ScrollView, Pressable, Modal } from "react-native";
import { useTheme } from "@/style/global";
import LibraryCard from "@/components/library/LibraryCard";
import { useCallback, useState } from "react";
import { useFocusEffect, useNavigation } from "expo-router";
import getUserPlaylists, { createPlaylist } from "@/data/playlists";
import type { Playlist } from "@/types/Playlist";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppText, AppTextInput } from "@/style/text";
import { LibraryHeaderRight } from "@/components/library/LibraryHeaderRight";
import { useLayoutEffect } from "react";
export default function Library() {
  const t = useTheme();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [playlistName, setPlaylistName] = useState("");
  const [newPlaylistOpen, setNewPlaylistOpen] = useState(false);
  const navigation = useNavigation();

  //This is literally only needed so that we can pass a call to the header button
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <LibraryHeaderRight onAdd={() => setNewPlaylistOpen(true)} />
      ),
    });
  }, [navigation]);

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

  function handleNewPlaylist() {
    const title = playlistName.trim();
    if (!title) return;
    try {
      setPlaylists(createPlaylist(title));
      setPlaylistName("");
      setNewPlaylistOpen(false);
    } catch (error) {
      console.error("Could not save playlist", error);
    }
  }

  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      <Modal
        visible={newPlaylistOpen}
        transparent={true}
        onRequestClose={() => {
          setNewPlaylistOpen(!newPlaylistOpen);
          setPlaylistName("");
        }}
      >
        <View style={[styles.newPlaylist]}>
          <View style={[styles.newPlaylistCard, { backgroundColor: t.card }]}>
            <AppText>New playlist name:</AppText>
            <View
              style={[
                styles.newPlaylistEntry,
                { backgroundColor: t.primarySubtle, borderColor: t.primary },
              ]}
            >
              <AppTextInput
                value={playlistName}
                onChangeText={setPlaylistName}
                maxLength={20}
                style={styles.textInput}
              ></AppTextInput>
            </View>
            <View style={styles.newPlaylistOptions}>
              <Pressable
                style={styles.button}
                onPress={() => {
                  setNewPlaylistOpen(false);
                  setPlaylistName("");
                }}
              >
                <AppText style={{ color: t.primary }}>Cancel</AppText>
              </Pressable>

              <Pressable
                style={styles.button}
                disabled={!playlistName.trim()}
                onPress={handleNewPlaylist}
              >
                <AppText style={{ color: t.primary }}>Create</AppText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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

const styles = StyleSheet.create({
  newPlaylist: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  newPlaylistCard: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minWidth: 90,
    minHeight: 20,
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 10,
    gap: 15,
  },
  newPlaylistEntry: {
    paddingVertical: 0,
    includeFontPadding: false,
    height: 20,
    width: 120,
    display: "flex",
    borderWidth: 2,
    borderRadius: 3,
    justifyContent: "center",
  },
  textInput: {
    minHeight: 45,
    paddingHorizontal: 8,
  },
  newPlaylistOptions: {
    display: "flex",
    flexDirection: "row",
    gap: 20,
  },
  button: {},
});
