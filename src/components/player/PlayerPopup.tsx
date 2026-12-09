import { View, StyleSheet, Pressable } from "react-native";
import { useTheme } from "@/style/global";
import { usePlayback } from "@/context/PlaybackContext";
import PlayButton from "./PlayButton";
import SongArt from "@/components/song/SongArt";
import NextButton from "./NextButton";
import PreviousButton from "./PreviousButton";
import { AppText } from "@/style/text";
import { router } from "expo-router";
//import ProgressBar from "./ProgressBar";
export default function PlayerPopup() {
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
            <AppText title>{currentSong?.title}</AppText>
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
      {/* <ProgressBar /> */}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: "2%",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 64,
  },
  playerLeft: {
    flexDirection: "row",
    gap: "4%",
    height: "100%",
    alignItems: "center",
  },
  playerRight: {
    flexDirection: "row",
    gap: "4%",
    height: "100%",
    alignItems: "center",
  },
});
