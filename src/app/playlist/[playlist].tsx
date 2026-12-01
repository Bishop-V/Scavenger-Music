import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/typography";
export default function PlaylistPage() {
  const { playlist } = useLocalSearchParams<{ playlist: string }>();
  const t = useTheme();

  return (
    <View>
      <AppText variant="title" style={{ color: t.text }}>
        {playlist}
      </AppText>
    </View>
  );
}
