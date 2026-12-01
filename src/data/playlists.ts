import { Playlist } from "@/types/Playlist";

export default function getUserPlaylists() {
  return userPlaylists;
}

const userPlaylists: Playlist[] = [];
