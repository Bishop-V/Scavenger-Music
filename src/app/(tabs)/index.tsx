import { View, StyleSheet, ScrollView, Pressable, Modal } from "react-native";
import global, { useTheme } from "@/style/global";
import LibraryCard from "@/components/library/LibraryCard";
import { useCallback, useState } from "react";
import { useFocusEffect, useNavigation } from "expo-router";
import getUserPlaylists from "@/data/playlists";
import type { Playlist } from "@/types/Playlist";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppText, AppTextInput } from "@/style/text";
import { LibraryHeaderRight } from "@/components/library/LibraryHeaderRight";
import { useLayoutEffect } from "react";
export default function Library() {
  const t = useTheme();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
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

  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      <Modal
        visible={newPlaylistOpen}
        transparent={true}
        onRequestClose={() => {
          setNewPlaylistOpen(!newPlaylistOpen);
        }}
      >
        <View style={[styles.newPlaylist]}>
          <View style={[styles.newPlaylistCard, { backgroundColor: t.card }]}>
            <Pressable
              style={styles.newPlaylistClose}
              onPress={() => setNewPlaylistOpen(false)}
            >
              <MaterialCommunityIcons
                name="close"
                style={[global.icon, { color: t.text }]}
              ></MaterialCommunityIcons>
            </Pressable>
            <AppText>New playlist name:</AppText>
            <View
              style={[
                styles.newPlaylistEntry,
                { backgroundColor: t.primarySubtle, borderColor: t.primary },
              ]}
            >
              <AppTextInput style={styles.textInput}></AppTextInput>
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
    minWidth: 220,
    minHeight: 100,
    padding: 40,
    borderRadius: 10,
    gap: 20,
  },
  newPlaylistEntry: {
    paddingVertical: 0,
    includeFontPadding: false,
    height: 20,
    minWidth: 80,
    display: "flex",
    borderWidth: 2,
    borderRadius: 3,
  },
  textInput: {
    flex: 1,
  },
  newPlaylistClose: {
    position: "absolute",
    right: 7,
    top: 7,
  },
});
