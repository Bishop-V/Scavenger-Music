import { Text, View, StyleSheet, ScrollView, Pressable } from "react-native";
import global, { useTheme } from "@/style/global";
import LibraryCard from "@/components/library/LibraryCard";
export default function Library() {
  const t = useTheme();
  return (
    <ScrollView style={[{ backgroundColor: t.bg }]}>
      <LibraryCard
        icon="music-accidental-sharp"
        title="All songs"
        href="/playlist/all-songs"
      />

      <LibraryCard icon="trumpet" title="Jazz" href="/playlist/jazz" />
      <LibraryCard
        icon="cheese"
        title="music for rats"
        href="/playlist/cheese"
      />
      <LibraryCard
        icon="cheese-off"
        title="not music for rats"
        href="/playlist/not-cheese"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
