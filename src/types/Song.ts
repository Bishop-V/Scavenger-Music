import { type Href } from "expo-router";

export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: Href;
};
