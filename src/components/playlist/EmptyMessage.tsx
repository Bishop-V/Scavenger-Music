import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { StyleSheet } from "react-native";

export default function EmptyPlaylistMessage() {
  const t = useTheme();

  return (
    <AppText style={[styles.main, { color: t.mutedText }]}>
      No songs added yet
    </AppText>
  );
}

const styles = StyleSheet.create({
  main: {
    textAlign: "center",
    marginTop: 40,
    paddingHorizontal: 24,
    fontSize: 15,
  },
});
