import { getPlaylistSongs } from "@/data/playlists";
import type { Playlist } from "@/types/Playlist";
import type { Song } from "@/types/Song";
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
};

const PlaybackContext = createContext<Playback | null>(null);

export function PlaybackProvider({ children }: PropsWithChildren) {
  const [queue, setQueue] = useState<Song[]>([]);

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
