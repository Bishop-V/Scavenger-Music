import { Song } from "@/types/Song";
import { View, StyleSheet } from "react-native";

export default function SongList(songs: Song[]) {
  <View style={styles.main}></View>;
}
const styles = StyleSheet.create({
  main: {
    display: "flex",
    flexDirection: "column",
  },
});
