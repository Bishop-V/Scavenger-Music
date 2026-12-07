import global, { useTheme } from "@/style/global";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { handleLibraryRefresh } from "@/data/musicFolder";
import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
//May want better feedback here, refresh is too fast for the animation to load
export function LibraryHeaderRight() {
  const t = useTheme();
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function refresh() {
    setIsRefreshing(true);
    try {
      await handleLibraryRefresh();
    } catch (error) {
      console.error("Library refresh failed", error);
    } finally {
      setIsRefreshing(false);
    }
  }
  return (
    <Pressable onPress={refresh} disabled={isRefreshing} style={styles.button}>
      {isRefreshing ? (
        <ActivityIndicator size="small" color={t.primary} />
      ) : (
        <MaterialCommunityIcons
          name="refresh"
          style={[global.icon, { color: t.text }]}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
