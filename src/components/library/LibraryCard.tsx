import { ComponentProps } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { AppText } from "@/style/text";
import { AppIcon } from "@/style/icon";
import { router, type Href } from "expo-router";
type Props = {
  icon: ComponentProps<typeof AppIcon>["name"];
  title: string;
  href: Href;
};

export default function LibraryCard({ icon, title, href }: Props) {
  return (
    <Pressable style={styles.row} onPress={() => router.navigate(href)}>
      <View style={styles.rowLeft}>
        <AppIcon name={icon} size={36} />
        <AppText title style={styles.title}>
          {title}
        </AppText>
      </View>

      {/* <Pressable style={styles.menu} onPress={() => {}}>
        <AppIcon name="dots-vertical" />
      </Pressable> */}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 70,
    paddingVertical: 8,
    paddingHorizontal: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  rowLeft: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  title: {
    flex: 1,
    fontSize: 24,
  },
  // menu: {
  //   alignItems: "center",
  //   justifyContent: "center",
  // },
});
