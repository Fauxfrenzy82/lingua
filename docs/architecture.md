# LINGUA architecture

## Product scope
Spanish only, mapped A1–C2. German and Greek are out of the active interface and release scope.

## Hosting and data
- Next.js on Vercel.
- Neon Postgres is the only planned application database.
- Curriculum and resource metadata are version-controlled in Git; learner-specific state belongs in Neon.
- Guest mode stores progress locally and must remain usable with no account or environment variables.
- Auth direction: Neon Auth (Managed Better Auth), with Google OAuth as an optional provider. Provider credentials and trusted origins are configured after the dedicated Neon project exists.
- `DATABASE_URL` and auth secrets are server-only. No database connection string in client bundles.
- All authenticated data access verifies the Neon Auth session on the server and scopes every query by the authenticated user ID. Do not trust a user ID supplied by the browser.
- MCP exposes public course material by default. Personal learner data requires authenticated, explicitly scoped tools and must never be available anonymously.

## Learning design
- CEFR-informed A1–C2 course map: six stages, six units per stage, five-session teaching cycle per unit.
- Assess listening, reading, spoken production, spoken interaction and writing separately.
- Progression gates use a minimum score per skill plus a portfolio/capstone; one quiz score cannot certify a CEFR level.
- Teach multiple Spanish varieties and register. Do not present Castilian Spanish as the only legitimate standard.
- Every resource records source, skill, CEFR band, cost, region/accent, transcript/caption availability and last verification date.
- Use spaced retrieval, cumulative review, learner error patterns and optional low-pressure streaks.

## Current implementation boundaries
- The detailed course map and resource catalogue are authored in `lib/spanish-roadmap.ts`.
- `db/schema.sql` is a proposed idempotent schema; it has not been applied to a Neon project.
- Guest progress is local-first. Neon cloud sync and Neon Auth are not yet configured.
- The current seed lesson content is not yet a fully authored 180-session course. Each unit still needs lesson scripts, audio/video selection, graded texts, answer keys and rubrics.
