import { RecentItem } from "@/types/RecentItem";

const recents: RecentItem[] = [
  {
    type: "song",
    song: {
      id: "s1",
      title: "Summertime Sadness",
      artist: "Lana Del Rey",
      album: "Born to Die",
      albumArt: "",
    },
  },
  {
    type: "song",
    song: {
      id: "s2",
      title: "Primadonna",
      artist: "Marina and the Diamonds",
      album: "Electra Heart",
      albumArt: "",
    },
  },
  {
    type: "playlist",
    playlist: {
      id: "p1",
      title: "Road Trip",
      href: "/(tabs)/library",
      icon: "playlist-music",
      songs: [],
    },
  },
  {
    type: "song",
    song: {
      id: "s3",
      title: "Группа крови",
      artist: "Кино",
      album: "Группа крови",
      albumArt: "",
      searchTranl: ["kino", "gruppa krovi"],
    },
  },
  {
    type: "song",
    song: {
      id: "s4",
      title: "Осколки",
      artist: "Amatory",
      album: "Вечно прячется судьба",
      albumArt: "",
      searchTranl: ["oskolki", "vechno pryachetsya sud'ba"],
    },
  },
  {
    type: "song",
    song: {
      id: "s5",
      title: "Do I Wanna Know?",
      artist: "Arctic Monkeys",
      album: "AM",
      albumArt: "",
    },
  },
  {
    type: "song",
    song: {
      id: "s6",
      title: "Video Games",
      artist: "Lana Del Rey",
      album: "Born to Die",
      albumArt: "",
    },
  },
  {
    type: "playlist",
    playlist: {
      id: "p2",
      title: "Liked Songs",
      href: "/(tabs)/library",
      icon: "heart",
      songs: [],
    },
  },
];

export default function getRecents() {
  return recents;
}
