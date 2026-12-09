import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { Host } from "@expo/ui";
import { Slider } from "@expo/ui/jetpack-compose";
import { StyleSheet, View } from "react-native";

export default function ProgressBar() {
  const t = useTheme();
  const { status, currentSong, seekTo } = usePlayback();
  const progress =
    status.duration > 0 ? status.currentTime / status.duration : 0;

  return (
    <View style={[styles.main]}>
      <Host matchContents={{ vertical: true }} style={styles.progbar}>
        <Slider
          value={progress}
          min={0}
          max={status.duration}
          onValueChange={seekTo}
        />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    height: "5%",
    width: "auto",
    borderRadius: 99,
    flex: 1,
  },
  progbar: {
    width: "100%",
  },
});
