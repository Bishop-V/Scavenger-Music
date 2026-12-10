//Rewrites the songs.json, and "All songs" playlist.
//Passing a folder URI to scan that folder.
//Passing nothing refreshes the saved folder.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Directory, File, Paths } from "expo-file-system";
import type { Song } from "@/types/Song";
import type { Playlist } from "@/types/Playlist";
import { parseBuffer } from "music-metadata";
export async function handleLibraryRefresh(folderUri?: string) {
  const uri = folderUri ?? (await AsyncStorage.getItem("libraryFolder"));
  const fileExtensions = [
    ".mp3",
    ".m4a",
    ".aac",
    ".flac",
    ".ogg",
    ".opus",
    ".wav",
  ];
  if (!uri) return;

  const folder = new Directory(uri);
  const songs: Record<string, Song> = {};

  for (const file of folder.list()) {
    if (
      file instanceof File &&
      fileExtensions.includes(file.extension.toLowerCase())
    ) {
      //https://www.npmjs.com/package/music-metadata
      const { common } = await parseBuffer(await file.bytes());

      songs[file.uri] = {
        id: file.uri,
        sourceUri: file.uri,
        title: common.title ?? file.name.replace(/\.[^.]+$/, ""),
        artist: common.artist,
        album: common.album,
      };
    }
  }

  const songsFile = new File(Paths.document, "songs.json");
  if (!songsFile.exists) songsFile.create();
  songsFile.write(JSON.stringify(songs));

  const playlistsFile = new File(Paths.document, "playlists.json");

  const allSongs: Playlist = {
    id: "all-songs",
    title: "All Songs",
    songIds: Object.keys(songs),
  };

  //refreshes/makes new All Songs
  let data = { playlists: [allSongs] };

  if (playlistsFile.exists) {
    data = JSON.parse(playlistsFile.textSync());

    const dataAllSongs = data.playlists.find(
      (playlist) => playlist.id === "all-songs",
    );

    if (dataAllSongs) {
      dataAllSongs.songIds = allSongs.songIds;
    } else {
      data.playlists.unshift(allSongs);
    }
  } else {
    playlistsFile.create();
  }

  playlistsFile.write(JSON.stringify(data));
}
