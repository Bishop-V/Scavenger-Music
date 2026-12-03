import { useTheme } from "@/style/global";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { File, Paths } from "expo-file-system";
import { useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: use async stroage to make playlists
export default function play() {
  const c = useTheme();

  // takes the song path then caches the song data to be played
  const { SongURL } = useLocalSearchParams<{ SongURL?: string }>();
  // fixes the file path
  const fileName = SongURL
    ? decodeURIComponent(SongURL).split("/").pop() || "temp.mp3"
    : "temp.mp3";
  // caches the song file
  const cachesong = fileName ? new File(Paths.cache, fileName) : null;
  const player = useAudioPlayer(cachesong?.uri ?? null);
  const status = useAudioPlayerStatus(player);

  // test for auto time skip
  // if (Math.trunc(status.currentTime) == Math.trunc(5)) {
  //   player.seekTo(80);
  // }

  return (
    <SafeAreaView style={[{ backgroundColor: c.bg }]}>
      <Button title="play" onPress={() => player.play()} />

      <Button title="pause" onPress={() => player.pause()} />

      <Button
        title="reset"
        onPress={() => {
          player.seekTo(0);
          player.pause();
        }}
      />

      <Button title="skip to" onPress={() => player.seekTo(80)} />
      <Text style={styles.item}>{SongURL}</Text>
      <Text style={styles.item}>timestamp: {status.currentTime}</Text>
      <Text style={styles.item}>duration: {status.duration}</Text>
      <Text style={styles.item}>loaded: {String(status.isLoaded)}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  item: { color: "white" },
});
