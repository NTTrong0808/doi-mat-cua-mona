export type MuseumId = 'louvre' | 'orsay' | 'pompidou';

export interface Hotspot {
  x: number;
  y: number;
  label: string;
  whisper: string;
}

export interface Artwork {
  id: string;
  week: number;
  museumId: MuseumId;
  titleVi: string;
  titleOriginal: string;
  artist: string;
  year: string;
  medium: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  imageUrl: string;
  palette: [string, string, string];
  lessonTagline: string;
  dadeQuote: string;
  shortStory: string;
  meaning: string;
  lesson: string;
  memoryAnchor: string;
  hotspots: Hotspot[];
}

export interface MuseumWing {
  id: MuseumId;
  name: string;
  frenchName: string;
  era: string;
  weeksRange: string;
  accentColor: string;
  accentSoft: string;
  subtitle: string;
  curatorNote: string;
}

export const wiki = (filename: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=900`;
