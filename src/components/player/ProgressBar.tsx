import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { StyleSheet, View } from "react-native";

export default function ProgressBar() {
  const t = useTheme();
  const { status, currentSong } = usePlayback();

  return (
    <View style={[{ backgroundColor: t.card }, styles.main]}>
      <View style={styles.progbar} />

      <AppText>
        Track: {status.currentIndex + 1} / {status.trackCount}
      </AppText>
      <AppText>
        Time: {status.currentTime}s / {status.duration}s
      </AppText>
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
