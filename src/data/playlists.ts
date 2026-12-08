import { File, Paths } from "expo-file-system";
import type { Playlist } from "@/types/Playlist";

import { randomUUID } from "expo-crypto";
const file = new File(Paths.document, "playlists.json");

export default async function getUserPlaylists(): Promise<Playlist[]> {
  if (!file.exists) return [];

  const data: { playlists: Playlist[] } = JSON.parse(await file.text());
  return data.playlists;
}

export function createPlaylist(title: string): Playlist[] {
  const data: { playlists: Playlist[] } = JSON.parse(file.textSync());

  data.playlists.push({
    id: randomUUID(),
    title,
    songIds: [],
  });

  file.write(JSON.stringify(data));
  return data.playlists;
}

//Returns the updated playlist if successful, returns null if it does not exist.
export async function deletePlaylist(
  id: Playlist["id"],
): Promise<Playlist[] | null> {
  const data: { playlists: Playlist[] } = JSON.parse(await file.text());

  const index = data.playlists.findIndex((playlist) => playlist.id === id);

  if (index === -1) return null;

  data.playlists.splice(index, 1);
  file.write(JSON.stringify(data));

  return data.playlists;
}
