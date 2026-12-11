export type CuratedVideo = {
  id: string;
  title: string;
  channel: string;
  url: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  unitIds: string[];
  sessionNumbers?: number[];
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
    unitIds: ["a1-01"],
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
    sessionNumbers: [4, 5],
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
  },
  {
    id: "Yo9KwQxh4T0",
    title: "How to Introduce Yourself in Spanish",
    channel: "Butterfly Spanish",
    url: "https://www.youtube.com/watch?v=Yo9KwQxh4T0",
    level: "A1",
    unitIds: ["a1-02"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Names, personal introductions and first conversations.",
    checked: "2026-12-11"
  },
  {
    id: "jZR9Urqs7DQ",
    title: "Tell Me How You Look in Spanish",
    channel: "Butterfly Spanish",
    url: "https://www.youtube.com/watch?v=jZR9Urqs7DQ",
    level: "A1",
    unitIds: ["a1-03"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Describing appearance and people; useful alongside the unit's description and possessive structures.",
    checked: "2026-12-11"
  },
  {
    id: "oR1XOb7zPsM",
    title: "How to Tell Time in Spanish",
    channel: "Butterfly Spanish",
    url: "https://www.youtube.com/watch?v=oR1XOb7zPsM",
    level: "A1",
    unitIds: ["a1-04"],
    sessionNumbers: [1, 2, 3],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Time expressions and daily schedules; complements the unit's routines and frequency work.",
    checked: "2026-12-11"
  },
  {
    id: "7iXFSyaMr_g",
    title: "The Top Travel Vocabulary in Spanish",
    channel: "Butterfly Spanish",
    url: "https://www.youtube.com/watch?v=7iXFSyaMr_g",
    level: "A2",
    unitIds: ["a2-06"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Travel and transport vocabulary; supports the travel-disruption and practical communication unit.",
    checked: "2026-12-11"
  },
  {
    id: "r_-L12lprWE",
    title: "What's the Difference Between Spanish in Mexico, Latin America, and Spain?",
    channel: "Butterfly Spanish",
    url: "https://www.youtube.com/watch?v=r_-L12lprWE",
    level: "B2",
    unitIds: ["b2-04"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Regional variation and accent awareness; an introductory comparison rather than a complete dialectology treatment.",
    checked: "2026-12-11"
  }
];

export function curatedVideoForUnit(unitId: string, sessionNumber = 1) {
  return curatedVideos.find(video =>
    video.unitIds.includes(unitId) &&
    (!video.sessionNumbers || video.sessionNumbers.includes(sessionNumber))
  ) ?? null;
}

export function curatedVideoForUnit(unitId: string) {
  return curatedVideos.find(video => video.unitIds.includes(unitId)) ?? null;
}
