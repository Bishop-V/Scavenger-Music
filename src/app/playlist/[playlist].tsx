import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { AppText } from "@/style/text";
export default function PlaylistPage() {
  const { playlist } = useLocalSearchParams<{ playlist: string }>();

  return (
    <View>
      <Stack.Screen options={{ title: "placeholder" }} />
      <AppText title>{playlist}</AppText>
    </View>
  );
}
