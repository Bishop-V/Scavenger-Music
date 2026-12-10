import LibraryCard from "@/components/library/LibraryCard";
import LibraryHeaderRight from "@/components/library/LibraryHeaderRight";
import WelcomeMessage from "@/components/library/WelcomeMessage";
import { createPlaylist, getUserPlaylists } from "@/data/playlists";
import { useTheme } from "@/style/global";
import { AppText, AppTextInput } from "@/style/text";
import type { Playlist } from "@/types/Playlist";
import { useFocusEffect, useNavigation } from "expo-router";
import { useCallback, useLayoutEffect, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";

export default function Library() {
  const t = useTheme();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [playlistName, setPlaylistName] = useState("");
  const [newPlaylistOpen, setNewPlaylistOpen] = useState(false);
  const [playlistsLoaded, setPlaylistsLoaded] = useState(false);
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
          if (active) {
            setPlaylists(savedPlaylists);
            setPlaylistsLoaded(true);
          }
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

  const showWelcome = playlistsLoaded && playlists.length === 0;

  return (
    <ScrollView style={[styles.main, { backgroundColor: t.bg }]}>
      <Modal
        visible={newPlaylistOpen}
        transparent
        onRequestClose={() => {
          setNewPlaylistOpen(false);
          setPlaylistName("");
        }}
      >
        <View style={styles.newPlaylist}>
          <View
            style={[
              styles.newPlaylistCard,
              { backgroundColor: t.card, borderColor: t.cardBorder },
            ]}
          >
            <AppText title style={styles.modalTitle}>
              New playlist name:
            </AppText>

            <AppTextInput
              value={playlistName}
              onChangeText={setPlaylistName}
              maxLength={20}
              style={[
                styles.textInput,
                { backgroundColor: t.bg, borderColor: t.cardBorder },
              ]}
            />

            <View style={styles.newPlaylistOptions}>
              <Pressable
                style={styles.button}
                onPress={() => {
                  setNewPlaylistOpen(false);
                  setPlaylistName("");
                }}
              >
                <AppText style={styles.buttonLabel}>Cancel</AppText>
              </Pressable>

              <Pressable
                style={styles.button}
                disabled={!playlistName.trim()}
                onPress={handleNewPlaylist}
              >
                <AppText
                  title
                  style={[styles.buttonLabel, { color: t.primary }]}
                >
                  Create
                </AppText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      {showWelcome ? (
        <WelcomeMessage />
      ) : (
        playlists.map((playlist) => (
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
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: 16,
  },
  newPlaylist: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.28)",
  },
  newPlaylistCard: {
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
  textInput: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 15,
  },
  newPlaylistOptions: {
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
