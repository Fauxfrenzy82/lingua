# LINGUA

**A Spanish-first language-learning studio mapped from CEFR A1 through C2.**

LINGUA is a responsive Next.js PWA with CEFR-informed pathways (A1–C2), guided lessons, embedded video support, interactive quizzes, writing prompts, browser-native pronunciation playback, vocabulary saving and local-first progress.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 + custom design system
- Local-first progress storage (works without an account)
- Neon Postgres planned for cloud learner data
- Neon Auth / Google OAuth planned after Neon project provisioning
- MCP-compatible HTTP endpoint at `/api/mcp`
- PWA manifest and offline shell cache

## Run locally

```bash
npm install
cp .env.example .env.local # optional; guest mode works without values
npm run dev
```

Open http://localhost:3000.

## Database and authentication
Neon Postgres is the selected database direction; Supabase is not used. Guest learning remains available without credentials. The `db/schema.sql` file defines the planned learner-data schema. Cloud persistence and Google sign-in will be enabled after a dedicated Neon project is selected and provisioned. Neon Auth (Managed Better Auth) is the preferred identity layer; Google OAuth requires provider configuration. Never expose `DATABASE_URL` or auth secrets to the browser.

## MCP
The endpoint is `POST /api/mcp` using JSON-RPC over HTTP. It exposes read-only tools:
- `list_languages`
- `get_curriculum`
- `get_lesson`

It also exposes `lingua://curriculum` as a read-only resource. The MCP endpoint currently exposes public curriculum only; it does not expose private learner data or mutate progress.

## Curriculum status
The full Spanish A1–C2 course map is in `lib/spanish-roadmap.ts`: six CEFR stages, six units per stage, five learning sessions per unit, skill outcomes, grammar, communicative functions, vocabulary domains, culture, assessment gates and a curated resource library. The map is a syllabus blueprint, not a claim that every lesson has already been authored. Course content must be written and validated unit by unit.

## Privacy and data
Guest progress is stored in this browser's local storage. Clearing browser data removes that local progress. Cloud sync is not enabled until Neon is provisioned and the server-side integration is configured. Do not enter sensitive personal information into writing exercises.

## Deployment
Connect this repository to Vercel and deploy the `main` branch. No required environment variables exist for the guest experience.
