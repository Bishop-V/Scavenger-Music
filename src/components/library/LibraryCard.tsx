import { ComponentProps } from "react";
import { StyleSheet, Pressable } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/typography";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";

type Props = {
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  title: string;
  href: Href;
};

export default function LibraryCard({ icon, title, href }: Props) {
  const t = useTheme();
  return (
    <Pressable style={styles.row} onPress={() => router.navigate(href)}>
      <MaterialCommunityIcons name={icon} size={52} color={t.text} />
      <AppText variant="title" style={[styles.title, { color: t.text }]}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 70,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  title: {
    flex: 1,
    fontSize: 24,
  },
});
