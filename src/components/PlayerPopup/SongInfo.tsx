import { View } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/typography";

export default function SongInfo() {
  const t = useTheme();
  return (
    <View>
      <AppText variant="title" style={{ color: t.text }}>
        Brakhage
      </AppText>
      <AppText style={{ color: t.text }}>Dots and Loops - Stereolab</AppText>
    </View>
  );
}
