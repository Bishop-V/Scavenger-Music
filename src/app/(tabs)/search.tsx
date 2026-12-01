import SearchBar from "@/components/SearchBar";
import { useTheme } from "@/style/global";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
export default function Search() {
  const t = useTheme();
  const [search, setSearch] = useState("");
  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      <View>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
