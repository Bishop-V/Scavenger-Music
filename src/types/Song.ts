export type Song = {
  //id is also the URI
  id: string;
  sourceUri: string;
  title: string;
  artist?: string;
  album?: string;
  albumArt?: string;
  searchTranslations?: string[];
};
