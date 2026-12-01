//Skeleton for settings options.
import global, { useTheme } from "@/style/global";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { AppTextInput } from "@/style/text";
export default function SearchBar({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  const t = useTheme();
  return (
    <View
      style={[
        styles.searchBar,
        { backgroundColor: t.card, borderColor: t.cardBorder },
      ]}
    >
      <View style={[styles.searchBarLeft]}>
        <MaterialCommunityIcons
          name="magnify"
          style={[global.icon, { color: t.text }]}
        ></MaterialCommunityIcons>
        <AppTextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={value}
          placeholder="Search"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    height: 40,
    paddingHorizontal: "2%",
    alignItems: "center",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 19,
    borderWidth: 2,
  },
  searchBarLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: "1%",
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});
