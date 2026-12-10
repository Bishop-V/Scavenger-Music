import NextButton from "@/components/player/NextButton";
import PlayButton from "@/components/player/PlayButton";
import PreviousButton from "@/components/player/PreviousButton";
import ProgressBar from "@/components/player/ProgressBar";
import SongArt from "@/components/song/SongArt";
import { usePlayback } from "@/context/PlaybackContext";
import { useTheme } from "@/style/global";
import { AppIcon } from "@/style/icon";
import { AppText } from "@/style/text";
import { router } from "expo-router";
import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";

export default function NowPlaying() {
  const t = useTheme();
  const { status, currentSong } = usePlayback();
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.main, { backgroundColor: t.sectionBg }]}>
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <AppIcon name="chevron-down" size={28} />
        </Pressable>
      </View>
      <View style={styles.player}>
        <SongArt uri={currentSong?.albumArt} size={width * 0.9}></SongArt>
        <View style={styles.playerInfo}>
          <View style={styles.playerText}>
            <AppText title>{currentSong?.title}</AppText>
            <AppText>
              {[currentSong?.album, currentSong?.artist]
                .filter(Boolean)
                .join(" - ")}
            </AppText>
          </View>
          <View style={styles.songProgress}>
            {/* TODO figure out the seconds */}
            {/* might get rid of seconds */}
            {/* <AppText>{status.currentTime.toFixed(0)}</AppText> */}
            <ProgressBar />
            {/* <AppText>{status.duration.toFixed(0)}</AppText> */}
          </View>

          <View style={styles.playerButtons}>
            <PreviousButton size={60} />
            <PlayButton size={60} />
            <NextButton size={60} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    display: "flex",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },
  player: {
    flex: 1,
    justifyContent: "center",
    display: "flex",
    alignItems: "center",
    gap: "3%",
    paddingHorizontal: "5%",
  },
  playerButtons: {
    justifyContent: "center",
    flexDirection: "row",
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  songProgress: {
    flexDirection: "row",
  },
  playerInfo: {
    display: "flex",
    gap: "3%",
    width: "100%",
  },
  playerText: {
    display: "flex",
    gap: "4%",
    justifyContent: "space-between",
  },
});
