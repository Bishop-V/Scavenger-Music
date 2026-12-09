import type { Song } from "@/types/Song";

export type Playlist = {
  id: string;
  title: string;
  songIds: Song["id"][];
};
