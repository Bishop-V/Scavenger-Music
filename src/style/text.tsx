//For reference: https://docs.expo.dev/develop/user-interface/fonts/
import { SpecialGothic_400Regular } from "@expo-google-fonts/special-gothic/400Regular";
import { SpecialGothic_600SemiBold } from "@expo-google-fonts/special-gothic/600SemiBold";
import { useFonts } from "expo-font";
import { createContext, useContext, type PropsWithChildren } from "react";
import {
  Text,
  TextInput,
  type TextProps,
  type TextInputProps,
} from "react-native";
import { useTheme } from "./global";

const fonts = {
  SpecialGothic: SpecialGothic_400Regular,
  SpecialGothicTitle: SpecialGothic_600SemiBold,
};

const fontStyles = {
  body: { fontFamily: "SpecialGothic", fontWeight: "normal" },
  title: { fontFamily: "SpecialGothicTitle", fontWeight: "normal" },
} as const;

const FontsLoaded = createContext(false);

export function FontProvider({ children }: PropsWithChildren) {
  //https://docs.expo.dev/versions/latest/sdk/font/#usefonts
  const [loaded] = useFonts(fonts);

  return <FontsLoaded value={loaded}>{children}</FontsLoaded>;
}

//Returns Gothic if loaded, defaults to system otherwise
export function useFontStyles() {
  return useContext(FontsLoaded)
    ? fontStyles
    : { body: undefined, title: undefined };
}

//Defaults to "body", optional flag for semibold
export function AppText({
  title,
  style,
  ...props
}: TextProps & { title?: boolean }) {
  const fonts = useFontStyles();
  const t = useTheme();

  const font = title ? fonts.title : fonts.body;

  return <Text {...props} style={[font, { color: t.text }, style]} />;
}

export function AppTextInput({ style, ...props }: TextInputProps) {
  const font = useFontStyles().body;
  const t = useTheme();
  return (
    <TextInput
      cursorColor={t.primary}
      placeholderTextColor={t.mutedText}
      {...props}
      style={[font, { color: t.text }, style]}
    />
  );
}
