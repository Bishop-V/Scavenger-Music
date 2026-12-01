import { ComponentProps } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/typography";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  onPress?: () => void;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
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
      <MaterialCommunityIcons name={icon} size={40} color={t.text} />
      <View style={styles.labels}>
        <AppText variant="title" style={[styles.title, { color: t.text }]}>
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
