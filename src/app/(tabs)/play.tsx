import { useTheme } from "@/style/global";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: use async stroage to make playlists
const audiopath = require("../../../assets/music/Cotards-Solution.mp3");
export default function play() {
  const { SongURL } = useLocalSearchParams<{ SongURL?: string }>();
  // const audiopath = require("../../../assets/music/Cotards-Solution.mp3");
  const audiopath = SongURL;
  const player = useAudioPlayer(audiopath);
  const status = useAudioPlayerStatus(player);
  const c = useTheme();

  if (Math.trunc(status.currentTime) == Math.trunc(5)) {
    player.seekTo(80);
  }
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
