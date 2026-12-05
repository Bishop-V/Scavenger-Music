import { useTheme } from "@/style/global";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: use async stroage to make playlists
export default function Play() {
  const c = useTheme();

  const { SongURL } = useLocalSearchParams<{ SongURL?: string }>();
  const player = useAudioPlayer(SongURL ?? null);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    if (SongURL && status.id === player.id && status.isLoaded) {
      player.play();
    }
  }, [SongURL, player, status.id, status.isLoaded]);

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
