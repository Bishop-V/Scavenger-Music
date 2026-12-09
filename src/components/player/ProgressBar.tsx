import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { Host } from "@expo/ui";
import { Box, Slider } from "@expo/ui/jetpack-compose";
import { size } from "@expo/ui/jetpack-compose/modifiers";
import { StyleSheet, View } from "react-native";

export default function ProgressBar() {
  const t = useTheme();
  const { status, currentSong, seekTo } = usePlayback();
  const progress = status.currentTime;

  return (
    <View style={[styles.main]}>
      <Host matchContents={{ vertical: true }} style={styles.progbar}>
        <Slider
          value={progress}
          min={0}
          max={status.duration}
          onValueChange={seekTo}
          colors={{
            thumbColor: t.primary,
            activeTrackColor: t.primary,
            inactiveTrackColor: t.primarySubtle,
          }}
        >
          <Slider.Thumb>
            <Box modifiers={[size(0, 0)]} />
          </Slider.Thumb>
        </Slider>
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
