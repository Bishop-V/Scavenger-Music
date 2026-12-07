import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { Directory } from "expo-file-system";
import SettingsElement from "@/components/settings/SettingsElement";
import { handleLibraryRefresh } from "@/data/musicFolder";
import { useTheme } from "@/style/global";

export default function Library() {
  const t = useTheme();
  const [folderPath, setFolderPath] = useState<string>();

  //Pulls saved folder
  useEffect(() => {
    AsyncStorage.getItem("libraryFolder")
      .then((uri) => setFolderPath(uri ?? undefined))
      .catch(console.error);
  }, []);

  const handleLibrarySelect = async () => {
    try {
      const folder = await Directory.pickDirectoryAsync();
      await handleLibraryRefresh(folder.uri);

      await AsyncStorage.setItem("libraryFolder", folder.uri);
      setFolderPath(folder.uri);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: t.bg }}>
      <SettingsElement
        icon="folder"
        title="Library Folder"
        description={
          folderPath && folderPath.length > 30
            ? `...${folderPath.slice(-30)}`
            : (folderPath ?? "None selected")
        }
        onPress={handleLibrarySelect}
      />
    </ScrollView>
  );
}
