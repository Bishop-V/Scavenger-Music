import { File, Paths } from "expo-file-system";
import type { Song } from "@/types/Song";

export async function getSongs(): Promise<Record<string, Song>> {
  const songsFile = new File(Paths.document, "songs.json");
  if (!songsFile.exists) return {};

  const songs: Record<string, Song> = JSON.parse(await songsFile.text());
  return songs;
}
