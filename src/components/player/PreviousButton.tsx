import { Pressable } from "react-native";
import { AppIcon } from "@/style/icon";
import { usePlayback } from "@/context/PlaybackContext";

type Props = {
  size?: number;
};

export default function PreviousButton({ size }: Props) {
  const { previousTrack } = usePlayback();

  return (
    <Pressable onPress={previousTrack}>
      <AppIcon name={"skip-previous"} size={size} />
    </Pressable>
  );
}
