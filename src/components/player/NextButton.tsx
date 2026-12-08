import { Pressable } from "react-native";
import { AppIcon } from "@/style/icon";
import { usePlayback } from "@/context/PlaybackContext";

type Props = {
  size?: number;
};

export default function NextButton({ size }: Props) {
  const { nextTrack } = usePlayback();

  return (
    <Pressable onPress={nextTrack}>
      <AppIcon name={"skip-next"} size={size} />
    </Pressable>
  );
}
