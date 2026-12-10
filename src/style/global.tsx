import { StyleSheet } from "react-native";
import { useSyncExternalStore } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const colors = {
  crow: {
    bg: "#101113",
    isDark: true,
    sectionBg: "#18191C",
    text: "#fff",
    mutedText: "#A2A9B1",
    primary: "#A29BFE",
    primarySubtle: "#A29BFE26",
    card: "#27292D",
    cardBorder: "#2D2F33",
  },
  magpie: {
    bg: "#0B1118",
    isDark: true,
    sectionBg: "#10161E",
    text: "#F6F8FB",
    mutedText: "#A8BBC9",
    primary: "#69D2CF",
    primarySubtle: "#69D2CF26",
    card: "#151C26",
    cardBorder: "#344650",
  },
  jackal: {
    bg: "#F5EDDF",
    isDark: false,
    sectionBg: "#EDE2CF",
    text: "#2B2118",
    mutedText: "#645341",
    primary: "#795008",
    primarySubtle: "#7950081A",
    card: "#E9DCC7",
    cardBorder: "#CBB598",
  },
  fox: {
    bg: "#21130F",
    isDark: true,
    sectionBg: "#2F1C15",
    text: "#FFF0DC",
    mutedText: "#C9AC9A",
    primary: "#FF9D61",
    primarySubtle: "#FF9D6126",
    card: "#372119",
    cardBorder: "#684030",
  },
};

let theme = colors.crow;
let hasSelectedTheme = false;

const listeners = new Set<() => void>();

export const useTheme = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => theme,
    () => colors.crow,
  );

export const setTheme = (name: keyof typeof colors) => {
  hasSelectedTheme = true;
  theme = colors[name];
  listeners.forEach((l) => l());
  AsyncStorage.setItem("theme", name);
};

export const loadTheme = async () => {
  const saved = await AsyncStorage.getItem("theme");
  const name = saved === "default" ? "crow" : saved;

  if (!hasSelectedTheme && name && Object.hasOwn(colors, name)) {
    theme = colors[name as keyof typeof colors];
    listeners.forEach((l) => l());
  }
};

const global = StyleSheet.create({
  icon: {
    fontSize: 20,
  },
  iconHuge: {
    fontSize: 60,
  },
  header1: {
    fontSize: 23,
  },
});

export default global;
