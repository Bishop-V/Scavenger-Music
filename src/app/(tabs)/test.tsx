import { Directory, File } from "expo-file-system";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, ScrollView, StyleSheet, View } from "react-native";

export default function PickMp3Screen() {
  const router = useRouter();
  const [paths, setPaths] = useState<string[]>([]);

  const handlePickDic = async () => {
    try {
      const result = await Directory.pickDirectoryAsync();

      const contents = result.list();

      const musicPaths: string[] = [];

      for (const item of contents) {
        if (item instanceof File) {
          console.log(item.uri);
          musicPaths.push(item.uri);
        }
      }
      setPaths(musicPaths);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pick music folder" onPress={handlePickDic} />
      <ScrollView style={styles.list}>
        {paths.map((path, index) => (
          <Button
            key={index}
            title={path}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/play",
                params: { SongURL: path },
              })
            }
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  list: { marginTop: 16 },
  item: { marginBottom: 8, fontSize: 14, color: "white" },
});
