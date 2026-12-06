import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { Song } from "@/types/Song";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";

type Props = {
  song: Song;
};

export default function SongTile({ song }: Props) {
  const theme = useTheme();
  const artist = song.artist ? song.artist : "N/A";
  const metadata = song.album ? `${artist} · ${song.album}` : artist;

  const play = () => {
    router.navigate({
      pathname: "/(tabs)/play",
      // Preserve the escapes inside Android document URIs through route decoding.
      // This is needed due to a bug in expo router https://github.com/expo/expo/issues/48421
      params: { SongURL: encodeURIComponent(song.sourceUri) },
    });
  };

  return (
    <View style={styles.main}>
      <Pressable style={styles.song} onPress={play}>
        {song.albumArt ? (
          <Image source={{ uri: song.albumArt }} style={styles.artwork} />
        ) : (
          <View
            style={[
              styles.artwork,
              styles.placeholderIcon,
              { backgroundColor: theme.card },
            ]}
          >
            <MaterialCommunityIcons
              name="music"
              size={20}
              color={theme.mutedText}
            />
          </View>
        )}
        <View style={styles.details}>
          <AppText title numberOfLines={1}>
            {song.title}
          </AppText>
          <AppText numberOfLines={1} style={{ color: theme.mutedText }}>
            {metadata}
          </AppText>
        </View>
      </Pressable>
      <Pressable onPress={() => {}} style={styles.menu}>
        <MaterialCommunityIcons
          name="dots-vertical"
          size={20}
          color={theme.text}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
  },
  song: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 16,
    paddingRight: 12,
    paddingVertical: 8,
  },
  artwork: {
    width: 50,
    height: 50,
    borderRadius: 6,
  },
  placeholderIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  menu: {
    width: 64,
    paddingRight: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
