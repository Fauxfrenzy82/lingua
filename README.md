# LINGUA

**A Spanish learning studio with 180 structured sessions from CEFR A1 to C2.**

LINGUA is a responsive Next.js learning application. It opens directly into the course: no account, registration, Google login or authentication is required. Learning progress, saved vocabulary and writing drafts are stored locally in the browser on the current device.

## Course design

- Six CEFR stages: A1, A2, B1, B2, C1 and C2.
- Six units per stage, five sessions per unit: 36 units and 180 sessions.
- Each session includes a learning objective, explicit instruction, model language, listening script, reading passage, speaking task, writing task, cultural context, guided practice sequence, five-question quiz with explanations and an assessment rubric.
- Unit maps include grammar, communicative functions, vocabulary domains, listening, speaking, reading, writing, cultural coverage and an integrated checkpoint.
- Browser speech synthesis provides audio playback for lesson explanations, examples, listening scripts, readings and speaking tasks. Playback selects an installed Spanish voice when available; voice availability depends on the learner's browser/device. Microphone dictation depends on browser support and permission.
- Every lesson has its own cached embedded-video lookup. When a learner opens a session, the app requests embeddable, safe-search YouTube results for that session's CEFR level and grammar/topic focus, then displays the selected result inside the lesson. Results are cached for 30 days. If no embeddable result is found, the lesson shows its topic-specific YouTube fallback link instead of a broken player.
- Video lookup requires a YouTube Data API v3 key in the server-side `YOUTUBE_API_KEY` environment variable. Without it, browser audio still works and the topic-specific video link remains available. Do not expose the key in client-side code.

## Run locally

```bash
npm install
cp .env.example .env.local
# Add YOUTUBE_API_KEY to .env.local for embedded video lookup
npm run dev
```

Open http://localhost:3000.

## Data and privacy

No sign-up or sign-in is available in this version. Progress is stored in local browser storage and can be exported from the progress page. Clearing browser storage or changing devices can remove or strand local progress, so export a backup before clearing data.

Neon Postgres remains the planned future option for cross-device sync. The schema is retained in `db/schema.sql`, but this local-first version does not send learner progress to Neon. No Supabase dependency is used.

## Embedded video configuration

Create a YouTube Data API v3 key in Google Cloud and add it to the Vercel project's Production and Preview environment variables as `YOUTUBE_API_KEY`, then redeploy. The key is read only by `/api/videos`; it is never sent to the browser. YouTube Data API search consumes quota (normally 100 quota units per search request; the default daily quota is typically 10,000 units). The app searches lazily as each of the 180 sessions is opened and caches each result for 30 days, rather than spending quota on all lessons at deployment time. YouTube may still restrict playback by region, age, privacy setting or the uploader's embedding preference.

## MCP

The read-only endpoint is `POST /api/mcp` using JSON-RPC over HTTP. It exposes the public Spanish course map, unit details, lesson content and curated resources. It does not expose or mutate private learner data.

## Quality checks

The course module validates the 180-session total, unique session IDs, required lesson sections, question counts, option counts and answer-key indices when imported by the application. The production build runs the Next.js TypeScript and static compilation checks as an additional integration check.

## Academic alignment

The CEFR pathway is a structured learning guide, not an official Instituto Cervantes course, examination or certificate. The roadmap is informed by the communicative competencies and progression of the CEFR and the Instituto Cervantes Plan Curricular.
