import { ComponentProps } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { type Href } from "expo-router";
import { Song } from "./Song";

export type Playlist = {
  id: string;
  title: string;
  href: Href;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  songs: Song[];
};
