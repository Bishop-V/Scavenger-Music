import { useLocalSearchParams } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { useTheme } from "expo-router";
export default function PlaylistPage() {
  const { playlist } = useLocalSearchParams<{ playlist: string }>();
  const t = useTheme();

  return (
    <View>
      <Text>{playlist}</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
