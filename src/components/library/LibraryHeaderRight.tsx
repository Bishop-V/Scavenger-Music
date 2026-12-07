import global, { useTheme } from "@/style/global";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { handleLibraryRefresh } from "@/data/musicFolder";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { useState } from "react";
//May want better feedback here, refresh is too fast for the animation to load
export function LibraryHeaderRight({ onAdd }: { onAdd: () => void }) {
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
    <View style={styles.main}>
      <Pressable
        onPress={refresh}
        disabled={isRefreshing}
        style={styles.button}
      >
        {isRefreshing ? (
          <ActivityIndicator size="small" color={t.primary} />
        ) : (
          <MaterialCommunityIcons
            name="refresh"
            style={[global.icon, { color: t.text }]}
          />
        )}
      </Pressable>

      <Pressable>
        <MaterialCommunityIcons
          onPress={onAdd}
          name="plus"
          style={[global.icon, { color: t.text }]}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "15",
  },
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
