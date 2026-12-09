import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import type { ComponentProps } from "react";
import global, { useTheme } from "./global";

export function AppIcon({
  color,
  size = global.icon.fontSize,
  ...props
}: ComponentProps<typeof MaterialCommunityIcons>) {
  const t = useTheme();

  return (
    <MaterialCommunityIcons {...props} color={color ?? t.text} size={size} />
  );
}
