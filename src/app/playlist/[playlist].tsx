import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { AppText } from "@/style/text";
import { useEffect, useState } from "react";
export default function PlaylistPage() {
  const { playlist } = useLocalSearchParams<{ playlist: string }>();
  const [title, setTitle] = useState("Playlist");
  const [songs, setSongs] = useState<Song[]>([]);

  return (
    <View>
      <Stack.Screen options={{ title: "placeholder" }} />
      <AppText title>{playlist}</AppText>
    </View>
  );
}
