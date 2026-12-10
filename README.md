# LINGUA

**A personal language-learning studio for Spanish, German and Greek.**

LINGUA is a responsive Next.js PWA with CEFR-informed pathways (A1–C2), guided lessons, embedded video support, interactive quizzes, writing prompts, browser-native pronunciation playback, vocabulary saving and local-first progress.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 + custom design system
- Local-first progress storage (works without an account)
- Optional Supabase Auth and cloud identity
- MCP-compatible HTTP endpoint at `/api/mcp`
- PWA manifest and offline shell cache

## Run locally

```bash
npm install
cp .env.example .env.local # optional; guest mode works without values
npm run dev
```

Open http://localhost:3000.

## Optional Google sign-in
1. Create a Supabase project on the free tier.
2. Add the project URL and anon key to Vercel/local environment as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Enable Google as an OAuth provider in Supabase and configure the redirect URLs.
4. Redeploy. Without configuration, LINGUA remains fully usable in guest mode.

## MCP
The endpoint is `POST /api/mcp` using JSON-RPC over HTTP. It exposes read-only tools:
- `list_languages`
- `get_curriculum`
- `get_lesson`

It also exposes `lingua://curriculum` as a read-only resource. The MCP endpoint currently exposes public curriculum only; it does not expose private learner data or mutate progress.

## Curriculum status
The six CEFR stages are scaffolded for all three languages. Spanish A1 includes original foundational instruction and selected embedded video references; other units currently provide structured starter lessons and topic-specific video discovery. The product is a usable first release, not yet a complete accredited A1–C2 course or a substitute for official CEFR examinations.

## Privacy and data
Guest progress is stored in this browser's local storage. Clearing browser data removes that local progress. Cloud sync is not enabled until Supabase credentials are supplied. Do not enter sensitive personal information into writing exercises.

## Deployment
Connect this repository to Vercel and deploy the `main` branch. No required environment variables exist for the guest experience.
