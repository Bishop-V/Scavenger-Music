import SongArt from "@/components/song/SongArt";
import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import NextButton from "./NextButton";
import PlayButton from "./PlayButton";
import PreviousButton from "./PreviousButton";
import ProgressBar from "./ProgressBar";
export default function PlayerBar() {
  function maxTitleLength(title: String) {
    // idk why but the lower the number more characters show, it works this way
    const maxLength: number = 6;
    if (title.length <= maxLength) return title;
    // I put the math in wrong I think but it works really well this way
    return title.slice(0, title.length - maxLength - 3) + "...";
  }

  const { status, currentSong } = usePlayback();
  const t = useTheme();

  //only shows when queue has music
  if (status.trackCount === 0) {
    return null;
  }

  return (
    <Pressable
      onPress={() => router.navigate("/now-playing")}
      style={[styles.main, { backgroundColor: t.sectionBg }]}
    >
      <View style={[styles.controls]}>
        <View style={styles.playerLeft}>
          <SongArt uri={currentSong?.albumArt} />
          <View>
            <AppText title>{maxTitleLength(currentSong?.title ?? "")}</AppText>
            <AppText>
              {[currentSong?.album, currentSong?.artist]
                .filter(Boolean)
                .join(" - ")}
            </AppText>
          </View>
        </View>
        <View style={styles.playerRight}>
          <PreviousButton />
          <PlayButton />
          <NextButton />
        </View>
      </View>
      <View style={styles.progressBar}>
        <ProgressBar />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: "3%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 50,
    paddingTop: 12,
  },
  playerLeft: {
    flexDirection: "row",
    gap: 12,
    height: "100%",
    alignItems: "center",
  },
  playerRight: {
    flexDirection: "row",
    gap: 10,
    height: "100%",
    alignItems: "center",
  },
  songTitle: {
    flex: 1,
  },
  progressBar: {
    width: "100%",
  },
});
