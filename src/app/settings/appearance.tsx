import { Text, View, StyleSheet, ScrollView } from "react-native";
import global, { useTheme, colors } from "@/style/global";
import { ThemeOption } from "@/components/settings/ThemeOption";

export default function Appearance() {
  const t = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={styles.content}
    >
      <Text style={[{ color: t.text }, global.header1]}>Color themes</Text>

      <View style={styles.themeSelect}>
        {Object.keys(colors).map((name) => (
          <ThemeOption key={name} name={name as keyof typeof colors} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  themeSelect: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
});
