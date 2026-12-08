import { useState } from "react";
import { StyleSheet, Pressable } from "react-native";
import { AppIcon } from "@/style/icon";

type Props = {
  song?: String;
  size?: number;
};

export default function PlayButton({ size }: Props) {
  const [playing, setPlaying] = useState(true);
  return (
    <Pressable onPress={() => setPlaying((p) => !p)}>
      <AppIcon name={playing ? "play" : "pause"} size={size} />
    </Pressable>
  );
}

const styles = StyleSheet.create({});
