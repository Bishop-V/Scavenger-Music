import SearchBar from "@/components/search/SearchBar";
import SearchRow from "@/components/search/SearchRow";
import getRecents from "@/data/recents";
import global, { useTheme } from "@/style/global";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Search() {
  const t = useTheme();
  const [search, setSearch] = useState("");

  const input = search.toLowerCase();

  const searchResults = getRecents().filter((item) => {
    if (item.type === "song") {
      const text = [
        item.song.title,
        item.song.artist,
        item.song.album,
        ...(item.song.searchTranl ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return text.includes(input);
    }
    return item.playlist.title.toLowerCase().includes(input);
  });

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <SearchBar value={search} onChangeText={setSearch} />

      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
        {search === "" && (
          <Text style={[global.header1, { color: t.mutedText }]}>Recent</Text>
        )}
        {searchResults.map((item) => (
          <SearchRow
            key={item.type === "song" ? item.song.id : item.playlist.id}
            item={item}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({});
