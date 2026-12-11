export type CuratedVideo = {
  id: string;
  title: string;
  channel: string;
  url: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  unitIds: string[];
  language: "Spanish";
  subtitles: "English and Spanish" | "YouTube captions" | "Not confirmed";
  match: string;
  checked: string;
};

// Only videos found with a specific lesson/topic match are listed here.
// Search-result metadata is not a guarantee that a creator will keep embedding enabled;
// the API route verifies the public oEmbed response before returning a player.
export const curatedVideos: CuratedVideo[] = [
  {
    id: "RbMn2CikYgI",
    title: "Free Spanish Course for Beginners (A1): 4 Hours of Lessons",
    channel: "Spring Spanish",
    url: "https://www.youtube.com/watch?v=RbMn2CikYgI",
    level: "A1",
    unitIds: ["a1-01", "a1-02", "a1-03"],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "A1 foundations: greetings, introductions, vowels, alphabet, pronunciation, pronouns, nouns, articles, ser/estar, descriptions and family.",
    checked: "2026-12-11"
  },
  {
    id: "PZQjTWKFoIs",
    title: "Describe Your Day in Spanish (A1)",
    channel: "Fer Real Spanish",
    url: "https://www.youtube.com/watch?v=PZQjTWKFoIs",
    level: "A1",
    unitIds: ["a1-04"],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Daily routines, present tense, reflexive verbs, time expressions and guided speaking.",
    checked: "2026-12-11"
  },
  {
    id: "imgGOscEAMY",
    title: "Ordering Food in Spanish (A1)",
    channel: "Paso Languages",
    url: "https://www.youtube.com/watch?v=imgGOscEAMY",
    level: "A1",
    unitIds: ["a1-05"],
    language: "Spanish",
    subtitles: "English and Spanish",
    match: "Restaurant interaction, ordering, menu vocabulary, polite requests and a complete dialogue.",
    checked: "2026-12-11"
  },
  {
    id: "e8Rjdlw8QPI",
    title: "How to Ask for Directions in Spanish (A1)",
    channel: "Paso Languages",
    url: "https://www.youtube.com/watch?v=e8Rjdlw8QPI",
    level: "A1",
    unitIds: ["a1-06"],
    language: "Spanish",
    subtitles: "English and Spanish",
    match: "Places in town, asking where something is, directions, prepositions and a travel dialogue.",
    checked: "2026-12-11"
  },
  {
    id: "srgRjdo3siM",
    title: "How to Talk About Your Childhood (A2)",
    channel: "Paso Languages",
    url: "https://www.youtube.com/watch?v=srgRjdo3siM",
    level: "A2",
    unitIds: ["a2-05"],
    language: "Spanish",
    subtitles: "English and Spanish",
    match: "Imperfect tense, childhood routines, habits and narrative practice.",
    checked: "2026-12-11"
  }
];

export function curatedVideoForUnit(unitId: string) {
  return curatedVideos.find(video => video.unitIds.includes(unitId)) ?? null;
}
