import type { ComponentProps } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import { AppIcon } from "@/style/icon";

type Props = {
  onPress?: () => void;
  icon: ComponentProps<typeof AppIcon>["name"];
  title: string;
  description: string;
};

export default function SettingsElement({
  onPress,
  icon,
  title,
  description,
}: Props) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <AppIcon name={icon} size={40} />
      <View style={styles.labels}>
        <AppText title style={styles.title}>
          {title}
        </AppText>
        <AppText style={[styles.description, { color: t.mutedText }]}>
          {description}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  labels: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 20,
  },
  description: {
    fontSize: 16,
  },
});
