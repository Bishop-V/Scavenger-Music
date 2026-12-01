import { View, StyleSheet, Pressable } from "react-native";
import { useTheme, setTheme, colors } from "@/style/global";
import { AppText } from "@/style/text";

const swatches = ["bg", "primary", "text", "card", "cardBorder"] as const;

export const ThemeOption = ({ name }: { name: keyof typeof colors }) => {
  const t = useTheme();
  const theme = colors[name];
  return (
    <Pressable
      onPress={() => setTheme(name)}
      style={[{ backgroundColor: t.card }, styles.main]}
    >
      <AppText title style={styles.title}>
        {name}
      </AppText>

      <View style={styles.colorPalette}>
        {swatches.map((swatch) => (
          <View
            key={swatch}
            style={[styles.themePart, { backgroundColor: theme[swatch] }]}
          />
        ))}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  main: {
    flexBasis: "45%",
    flexGrow: 1,
    gap: 10,
    padding: 12,
    borderRadius: 12,
  },
  themePart: {
    flex: 1,
    height: 20,
    borderRadius: 4,
  },
  colorPalette: {
    flexDirection: "row",
    gap: 4,
  },
  title: {
    textTransform: "capitalize",
  },
});
