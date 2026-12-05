import { useTheme } from "@/style/global";
import { ScrollView } from "react-native";

export default function Home() {
  const theme = useTheme();
  return <ScrollView style={{ backgroundColor: theme.bg }} />;
}
