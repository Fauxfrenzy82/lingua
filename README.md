# LINGUA

**A Spanish learning studio with 180 structured sessions from CEFR A1 to C2.**

LINGUA is a responsive Next.js learning application. It opens directly into the course: no account, registration, Google login or authentication is required. Learning progress, saved vocabulary and writing drafts are stored locally in the browser on the current device.

## Course design

- Six CEFR stages: A1, A2, B1, B2, C1 and C2.
- Six units per stage, five sessions per unit: 36 units and 180 sessions.
- Each session includes a learning objective, explicit instruction, model language, listening script, reading passage, speaking task, writing task, cultural context, guided practice sequence, five-question quiz with explanations and an assessment rubric.
- Unit maps include grammar, communicative functions, vocabulary domains, listening, speaking, reading, writing, cultural coverage and an integrated checkpoint.
- Browser speech synthesis provides audio playback for lesson explanations, examples, listening scripts, readings and speaking tasks. Playback selects an installed Spanish voice when available; voice availability depends on the learner's browser/device. Microphone dictation depends on browser support and permission.
- Lessons use a curated video library for topics with a directly matched public lesson. The server checks YouTube oEmbed metadata before returning a player, then embeds the original video through YouTube's privacy-enhanced player. Curated entries do not require a Google API key. Units without a verified curated match can use optional YouTube Data API search when YOUTUBE_API_KEY is configured; otherwise they retain a topic-specific search link.
- The curated video set currently covers selected A1, A2, B1, B2, C1 and C2 units, with different session-specific matches where available; it currently contains 31 curated videos mapped across 18 of the 36 units; it is not yet a complete 36-unit/180-session video catalogue. Do not mistake a topic search link for a vetted embedded lesson.

## Run locally

```bash
npm install
cp .env.example .env.local
# Optional: add YOUTUBE_API_KEY to .env.local for dynamic YouTube discovery on units without curated matches
npm run dev
```

Open http://localhost:3000.

## Data and privacy

No sign-up or sign-in is available in this version. Progress is stored in local browser storage and can be exported from the progress page. Clearing browser storage or changing devices can remove or strand local progress, so export a backup before clearing data.

Neon Postgres remains the planned future option for cross-device sync. The schema is retained in `db/schema.sql`, but this local-first version does not send learner progress to Neon. No Supabase dependency is used.

## Embedded video configuration

Curated matches are checked through YouTube oEmbed at request time and cached. For broader automatic discovery, optionally configure a YouTube Data API v3 key in Vercel as YOUTUBE_API_KEY; it is read only by /api/videos and never sent to the browser. Search results are requested lazily and cached. A successful oEmbed response is a useful public-availability check, but playback can still be affected by regional, age, privacy or creator-side restrictions. The curated list is intentionally conservative: only videos with an identifiable topic match are assigned, and the remaining units are not falsely marked as covered.

## MCP

The read-only endpoint is `POST /api/mcp` using JSON-RPC over HTTP. It exposes the public Spanish course map, unit details, lesson content and curated resources. It does not expose or mutate private learner data.

## Quality checks

The course module validates the 180-session total, unique session IDs, required lesson sections, question counts, option counts and answer-key indices when imported by the application. The production build runs the Next.js TypeScript and static compilation checks as an additional integration check.

## Academic alignment

The CEFR pathway is a structured learning guide, not an official Instituto Cervantes course, examination or certificate. The roadmap is informed by the communicative competencies and progression of the CEFR and the Instituto Cervantes Plan Curricular.
