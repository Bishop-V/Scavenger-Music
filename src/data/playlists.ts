import { File, Paths } from "expo-file-system";
import type { Playlist } from "@/types/Playlist";
import type { Song } from "@/types/Song";
import { randomUUID } from "expo-crypto";
import { getSongs } from "./songs";
const file = new File(Paths.document, "playlists.json");

export async function getUserPlaylists(): Promise<Playlist[]> {
  if (!file.exists) return [];

  const data: { playlists: Playlist[] } = JSON.parse(await file.text());
  return data.playlists;
}

export function createPlaylist(title: string): Playlist[] {
  const data: { playlists: Playlist[] } = file.exists
    ? JSON.parse(file.textSync())
    : { playlists: [] };

  data.playlists.push({
    id: randomUUID(),
    title,
    songIds: [],
  });

  if (!file.exists) file.create();
  file.write(JSON.stringify(data));
  return data.playlists;
}

//Returns the updated playlist, returns null if it does not exist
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

export async function getPlaylistSongs(playlist: Playlist): Promise<Song[]> {
  const songsById = await getSongs();

  return playlist.songIds
    .map((id) => songsById[id])
    .filter((song) => song !== undefined);
}

//Returns the updated playlist, returns null if it does not exist
export async function deleteSongFromPlaylist(
  id: Playlist["id"],
  songId: Song["id"],
): Promise<Playlist[] | null> {
  const data: { playlists: Playlist[] } = JSON.parse(await file.text());

  const playlist = data.playlists.find((playlist) => playlist.id === id);

  if (!playlist) return null;

  playlist.songIds = playlist.songIds.filter((item) => item !== songId);
  file.write(JSON.stringify(data));

  return data.playlists;
}

//Returns the updated playlists if successful, returns null if it does not exist.
//Songs already in the playlist are blocked from being added again.
export async function addSongToPlaylist(
  id: Playlist["id"],
  songId: Song["id"],
): Promise<Playlist[] | null> {
  const data: { playlists: Playlist[] } = JSON.parse(await file.text());

  const playlist = data.playlists.find((playlist) => playlist.id === id);

  if (!playlist) return null;

  if (!playlist.songIds.includes(songId)) {
    playlist.songIds.push(songId);
    file.write(JSON.stringify(data));
  }

  return data.playlists;
}
