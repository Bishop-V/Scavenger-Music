import { Directory, File } from "expo-file-system";
import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

export default function PickMp3Screen() {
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
          <Text key={index} style={styles.item}>
            {path}
          </Text>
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
