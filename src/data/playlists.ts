import { File, Paths } from "expo-file-system";
import type { Playlist } from "@/types/Playlist";

export default async function getUserPlaylists(): Promise<Playlist[]> {
  const playlistsFile = new File(Paths.document, "playlists.json");
  if (!playlistsFile.exists) return [];

  const data: { playlists: Playlist[] } = JSON.parse(await playlistsFile.text());
  return data.playlists;
}
