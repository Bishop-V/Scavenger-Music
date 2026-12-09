import { getPlaylistSongs } from "@/data/playlists";
import type { Playlist } from "@/types/Playlist";
import type { Song } from "@/types/Song";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    useAudioPlaylist,
    useAudioPlaylistStatus,
    type AudioPlaylistStatus,
} from "expo-audio";
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type PropsWithChildren,
} from "react";

type Playback = {
  status: AudioPlaylistStatus;
  currentSong: Song | undefined;
  playSongs: (input: Playlist | Song[]) => void;
  togglePlay: () => void;
  previousTrack: () => void;
  nextTrack: () => void;
  seekTo: (seconds: number) => void;
  recentlyPlayed: string[];
};

const PlaybackContext = createContext<Playback | null>(null);

export function PlaybackProvider({ children }: PropsWithChildren) {
  const [queue, setQueue] = useState<Song[]>([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState<string[]>([]);

  const player = useAudioPlaylist({
    sources: queue.map((song) => ({ uri: song.sourceUri })),
  });

  const status = useAudioPlaylistStatus(player);

  //Plays once you set a queue
  useEffect(() => {
    if (queue.length > 0) {
      player.play();
    }
  }, [player, queue]);

  //load saved recently played songs when the app starts
  useEffect(() => {
    AsyncStorage.getItem("recentlyPlayed")
      .then((savedSongs) => {
        if (savedSongs) setRecentlyPlayed(JSON.parse(savedSongs));
      })
      .catch(console.error);
  }, []);

  const currentSong = queue[status.currentIndex];

  //puts the song that is currently playing to the front of recently played
  useEffect(() => {
    if (!currentSong) return;

    setRecentlyPlayed((prevList) => {
      const updatedRecentList = [
        currentSong.id,
        ...prevList.filter((id) => id !== currentSong.id),
      ].slice(0, 20);

      AsyncStorage.setItem("recentlyPlayed", JSON.stringify(updatedRecentList));
      return updatedRecentList;
    });
  }, [currentSong?.id]);

  //takes either a Playlist or an Array of songs.
  async function playSongs(input: Playlist | Song[]) {
    const songs = Array.isArray(input) ? input : await getPlaylistSongs(input);

    setQueue(songs);
  }

  function togglePlay() {
    if (queue.length === 0) {
      return;
    }
    if (player.playing) {
      player.pause();
      return;
    } else {
      player.play();
      return;
    }
  }

  return (
    <PlaybackContext.Provider
      value={{
        status,
        currentSong: queue[status.currentIndex],
        recentlyPlayed,
        playSongs,
        togglePlay,
        nextTrack: () => player.next(),
        previousTrack: () => player.previous(),
        seekTo: (seconds: number) => player.seekTo(seconds),
      }}
    >
      {children}
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  return useContext(PlaybackContext)!;
}
