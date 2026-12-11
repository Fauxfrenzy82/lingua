# LINGUA

**A Spanish learning studio with 180 structured sessions from CEFR A1 to C2.**

LINGUA is a responsive Next.js learning application. It opens directly into the course: no account, registration, Google login or authentication is required. Learning progress, saved vocabulary and writing drafts are stored locally in the browser on the current device.

## Course design

- Six CEFR stages: A1, A2, B1, B2, C1 and C2.
- Six units per stage, five sessions per unit: 36 units and 180 sessions.
- Each session includes a learning objective, explicit instruction, model language, listening script, reading passage, speaking task, writing task, cultural context, guided practice sequence, five-question quiz with explanations and an assessment rubric.
- Unit maps include grammar, communicative functions, vocabulary domains, listening, speaking, reading, writing, cultural coverage and an integrated checkpoint.
- Browser speech synthesis supports listening to model phrases and task instructions. Microphone dictation depends on browser support and permission.
- Video discovery links are level- and topic-specific. The application does not claim that an external video is embedded when no verified video ID is available.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Data and privacy

No sign-up or sign-in is available in this version. Progress is stored in local browser storage and can be exported from the progress page. Clearing browser storage or changing devices can remove or strand local progress, so export a backup before clearing data.

Neon Postgres remains the planned future option for cross-device sync. The schema is retained in `db/schema.sql`, but this local-first version does not send learner progress to Neon. No Supabase dependency is used.

## MCP

The read-only endpoint is `POST /api/mcp` using JSON-RPC over HTTP. It exposes the public Spanish course map, unit details, lesson content and curated resources. It does not expose or mutate private learner data.

## Quality checks

The course module validates the 180-session total, unique session IDs, required lesson sections, question counts, option counts and answer-key indices when imported by the application. The production build runs the Next.js TypeScript and static compilation checks as an additional integration check.

## Academic alignment

The CEFR pathway is a structured learning guide, not an official Instituto Cervantes course, examination or certificate. The roadmap is informed by the communicative competencies and progression of the CEFR and the Instituto Cervantes Plan Curricular.
