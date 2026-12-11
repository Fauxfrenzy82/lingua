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
    id: "5MTExQ5xoZ0",
    title: "How to Introduce Yourself in Spanish (A1)",
    channel: "Fer Real Spanish",
    url: "https://www.youtube.com/watch?v=5MTExQ5xoZ0",
    level: "A1",
    unitIds: ["a1-02"],
    sessionNumbers: [5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Full personal introduction: name, nationality, origin, age, residence and languages.",
    checked: "2026-12-11"
  },
  {
    id: "TixQJUjQRPU",
    title: "Learn A2/B1 Spanish: Travel Stories and Past Tenses",
    channel: "Best Way to Learn Spanish",
    url: "https://www.youtube.com/watch?v=TixQJUjQRPU",
    level: "A2",
    unitIds: ["a2-01"],
    sessionNumbers: [4, 5],
    language: "Spanish",
    subtitles: "English and Spanish",
    match: "Past travel stories combining preterite and imperfect with deliberate pauses for shadowing.",
    checked: "2026-12-11"
  },

  {
    id: "81W5oQLDHWg",
    title: "Real Spanish Conversation B1: Job Interview",
    channel: "Spanish with Diana Palafox",
    url: "https://www.youtube.com/watch?v=81W5oQLDHWg",
    level: "B1",
    unitIds: ["b1-03"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "A B1-level job interview conversation; supports work, education and professional self-presentation.",
    checked: "2026-12-11"
  },
  {
    id: "qDEL6BXPkzA",
    title: "Spanish Prepositions of Place: En, Sobre, Debajo, Entre and More",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=qDEL6BXPkzA",
    level: "A2",
    unitIds: ["a2-02"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Location and spatial prepositions; matches home, neighbourhood and services.",
    checked: "2026-12-11"
  },
  {
    id: "HIpiHsi0EnA",
    title: "Only Advanced Spanish Learners Can Understand This Conversation (C1)",
    channel: "LightSpeed Spanish",
    url: "https://www.youtube.com/watch?v=HIpiHsi0EnA",
    level: "C1",
    unitIds: ["c1-03"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Natural-speed conversation and everyday expressions for advanced listening; Spain variety.",
    checked: "2026-12-11"
  },
  {
    id: "B7YuJh-ErMo",
    title: "25 Minutes of Spanish Listening: C1-C2 Level",
    channel: "Everyday Español",
    url: "https://www.youtube.com/watch?v=B7YuJh-ErMo",
    level: "C2",
    unitIds: ["c2-04", "c2-06"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "YouTube captions",
    match: "Advanced natural-speed listening, nuance, idioms and regional accent recognition; supports expert listening and capstone practice.",
    checked: "2026-12-11"
  },
  {
    id: "GZDnMx9TbE8",
    title: "Spanish Definite Articles: El, La, Los, Las",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=GZDnMx9TbE8",
    level: "A1",
    unitIds: ["a1-02", "a1-03"],
    sessionNumbers: [2, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Gender and number agreement in definite articles; supports first conversations and descriptions.",
    checked: "2026-12-11"
  },
  {
    id: "NsVMm1Q2sL8",
    title: "Spanish Indefinite Articles: Un, Una, Unos, Unas",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=NsVMm1Q2sL8",
    level: "A1",
    unitIds: ["a1-02"],
    sessionNumbers: [4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Indefinite articles, noun agreement and first-mention structures.",
    checked: "2026-12-11"
  },
  {
    id: "UYNN-kmwm3w",
    title: "Spanish Possessive Adjectives: Mi, Tu, Su, Nuestro",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=UYNN-kmwm3w",
    level: "A1",
    unitIds: ["a1-03"],
    sessionNumbers: [4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Possessives and agreement; useful for family and object descriptions.",
    checked: "2026-12-11"
  },
  {
    id: "-fzx_1NBZaE",
    title: "Spanish Object Pronouns: Direct vs Indirect",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=-fzx_1NBZaE",
    level: "A2",
    unitIds: ["a2-03"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Direct and indirect object pronouns; supports practical requests and service interactions.",
    checked: "2026-12-11"
  },
  {
    id: "phjr8afFvU0",
    title: "Spanish Question Words: Qué, Quién, Dónde, Cuándo, Cómo, Cuánto",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=phjr8afFvU0",
    level: "A1",
    unitIds: ["a1-02", "a1-06"],
    sessionNumbers: [1, 3],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Question words for introductions, information exchange and asking for directions.",
    checked: "2026-12-11"
  },
  {
    id: "G8NK4X-z3aw",
    title: "Cuando Subjunctive Spanish: The When Rule",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=G8NK4X-z3aw",
    level: "B2",
    unitIds: ["b2-02"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Subjunctive after cuando for future events; a focused advanced grammar match.",
    checked: "2026-12-11"
  },
  {
    id: "o1pPr3RaYWE",
    title: "SER Conjugation: Master the Spanish To Be in Every Tense",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=o1pPr3RaYWE",
    level: "A1",
    unitIds: ["a1-02"],
    sessionNumbers: [1, 2],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Identity, origin and core ser forms; matched to first-conversation foundations.",
    checked: "2026-12-11"
  },
  {
    id: "MxWH9StyhAM",
    title: "Ser vs Estar: The Spanish To Be, Explained",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=MxWH9StyhAM",
    level: "A1",
    unitIds: ["a1-03"],
    sessionNumbers: [1, 2],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Description and location; explains the central ser/estar distinction.",
    checked: "2026-12-11"
  },
  {
    id: "nWgXqkJGS5w",
    title: "Tener Conjugation: Full Guide and Expressions",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=nWgXqkJGS5w",
    level: "A1",
    unitIds: ["a1-03"],
    sessionNumbers: [3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Tener, possession and common expressions; supports descriptions and personal information.",
    checked: "2026-12-11"
  },
  {
    id: "1BAs9q9d1AU",
    title: "Spanish Present Tense: Endings, Model Verbs and Uses",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=1BAs9q9d1AU",
    level: "A1",
    unitIds: ["a1-04"],
    sessionNumbers: [1, 2],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Regular present tense verbs for daily routines and habits.",
    checked: "2026-12-11"
  },
  {
    id: "fgCbRQ0bNrk",
    title: "Ir a in Spanish: The Going-To Future",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=fgCbRQ0bNrk",
    level: "A2",
    unitIds: ["a2-04"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Plans and intentions using ir a + infinitive; matches invitations and social planning.",
    checked: "2026-12-11"
  },
  {
    id: "_g5J9MUAg2Q",
    title: "Spanish Preterite Tense: The Complete Beginner Guide",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=_g5J9MUAg2Q",
    level: "A2",
    unitIds: ["a2-01"],
    sessionNumbers: [1, 2, 3],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Completed past events; core form for personal stories and travel experiences.",
    checked: "2026-12-11"
  },
  {
    id: "MjG8TE31aq8",
    title: "Spanish Present Perfect: He Hecho, Has Visto",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=MjG8TE31aq8",
    level: "A2",
    unitIds: ["a2-01"],
    sessionNumbers: [4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Present perfect for life experience and recent events; adjacent past-tense extension.",
    checked: "2026-12-11"
  },
  {
    id: "H9Ag9Nw50Gg",
    title: "Spanish Imperfect Tense: How to Say Used To",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=H9Ag9Nw50Gg",
    level: "A2",
    unitIds: ["a2-05"],
    sessionNumbers: [1, 2, 3],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Imperfect tense for past habits, background and descriptions.",
    checked: "2026-12-11"
  },
  {
    id: "jdUg9wAUidQ",
    title: "Spanish Future Tense: Talk About the Future",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=jdUg9wAUidQ",
    level: "A2",
    unitIds: ["a2-06"],
    sessionNumbers: [1, 2, 3],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Future forms for plans, predictions and travel arrangements.",
    checked: "2026-12-11"
  },
  {
    id: "4Y_pHeSMdx4",
    title: "Spanish Conditional Tense: Endings and Irregular Stems",
    channel: "Profe Fer",
    url: "https://www.youtube.com/watch?v=4Y_pHeSMdx4",
    level: "B1",
    unitIds: ["b1-02"],
    sessionNumbers: [1, 2, 3, 4, 5],
    language: "Spanish",
    subtitles: "Not confirmed",
    match: "Conditional forms for qualified claims, hypothetical reasoning and polite discussion.",
    checked: "2026-12-11"
  },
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

