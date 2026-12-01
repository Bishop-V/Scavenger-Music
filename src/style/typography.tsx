import { SpecialGothic_400Regular } from "@expo-google-fonts/special-gothic/400Regular";
import { SpecialGothic_600SemiBold } from "@expo-google-fonts/special-gothic/600SemiBold";
import { useFonts } from "expo-font";
import { createContext, useContext, type PropsWithChildren } from "react";
import { Text, type TextProps, type TextStyle } from "react-native";

const fontAssets = {
  SpecialGothic: SpecialGothic_400Regular,
  SpecialGothicSemiBold: SpecialGothic_600SemiBold,
};

type Typography = Record<"body" | "title", TextStyle>;

const systemTypography: Typography = { body: {}, title: {} };
const specialGothicTypography: Typography = {
  body: { fontFamily: "SpecialGothic", fontWeight: "normal" },
  title: { fontFamily: "SpecialGothicSemiBold", fontWeight: "normal" },
};

const TypographyContext = createContext(systemTypography);

export function TypographyProvider({ children }: PropsWithChildren) {
  const [loaded] = useFonts(fontAssets);

  return (
    <TypographyContext.Provider
      value={loaded ? specialGothicTypography : systemTypography}
    >
      {children}
    </TypographyContext.Provider>
  );
}

export function useTypography() {
  return useContext(TypographyContext);
}

export function AppText({
  variant = "body",
  style,
  ...props
}: TextProps & { variant?: keyof Typography }) {
  const typography = useTypography();
  return <Text {...props} style={[typography[variant], style]} />;
}
