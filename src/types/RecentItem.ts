import { Playlist } from "./Playlist";
import { Song } from "./Song";

export type RecentItem =
  | { type: "song"; song: Song }
  | { type: "playlist"; playlist: Playlist };
