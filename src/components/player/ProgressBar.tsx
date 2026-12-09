import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { Host } from "@expo/ui";
import { LinearProgressIndicator } from "@expo/ui/jetpack-compose";
import { StyleSheet, View } from "react-native";

export default function ProgressBar() {
  const t = useTheme();
  const { status, currentSong } = usePlayback();

  return (
    <View style={[styles.main]}>
      <Host matchContents>
        <LinearProgressIndicator
          progress={status.currentTime / status.duration}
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
  },
  progbar: {
    width: "100%",
    height: 6,
    borderRadius: "999px",
  },
});
