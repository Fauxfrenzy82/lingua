-- LINGUA learner-data schema for Neon Postgres.
-- Curriculum remains version-controlled in the application; this database stores learner-owned data only.
-- All queries must be made server-side after verifying the Neon Auth session.
CREATE TABLE IF NOT EXISTS learner_profiles (
  user_id TEXT PRIMARY KEY,
  display_name TEXT,
  native_language TEXT NOT NULL DEFAULT 'en',
  target_language TEXT NOT NULL DEFAULT 'es' CHECK (target_language = 'es'),
  timezone TEXT NOT NULL DEFAULT 'Africa/Kampala',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS learner_progress (
  user_id TEXT NOT NULL,
  lesson_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','in_progress','completed','needs_review')),
  mastery_score NUMERIC(5,2) CHECK (mastery_score BETWEEN 0 AND 100),
  last_studied_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);
CREATE TABLE IF NOT EXISTS assessment_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  assessment_id TEXT NOT NULL,
  skill TEXT NOT NULL CHECK (skill IN ('listening','reading','spoken_production','spoken_interaction','writing','grammar','vocabulary')),
  score NUMERIC(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100),
  max_score NUMERIC(7,2),
  answers JSONB NOT NULL DEFAULT '[]'::jsonb,
  feedback JSONB NOT NULL DEFAULT '{}'::jsonb,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS vocabulary_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  lemma TEXT NOT NULL,
  meaning TEXT NOT NULL,
  example_sentence TEXT,
  source_lesson_id TEXT,
  region_tag TEXT,
  ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
  interval_days INTEGER NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  due_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, lemma)
);
CREATE TABLE IF NOT EXISTS writing_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  prompt_id TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('A1','A2','B1','B2','C1','C2')),
  body TEXT NOT NULL,
  self_assessment JSONB NOT NULL DEFAULT '{}'::jsonb,
  feedback JSONB NOT NULL DEFAULT '{}'::jsonb,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  revised_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS learning_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  activity_type TEXT NOT NULL,
  lesson_id TEXT,
  active_seconds INTEGER NOT NULL DEFAULT 0 CHECK (active_seconds >= 0)
);
CREATE TABLE IF NOT EXISTS learner_error_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  pattern_code TEXT NOT NULL,
  description TEXT NOT NULL,
  examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  occurrences INTEGER NOT NULL DEFAULT 1,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ,
  UNIQUE(user_id, pattern_code)
);
CREATE INDEX IF NOT EXISTS idx_progress_user_updated ON learner_progress(user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_assessments_user_skill_date ON assessment_attempts(user_id, skill, attempted_at DESC);
CREATE INDEX IF NOT EXISTS idx_vocab_due ON vocabulary_cards(user_id, due_at);
CREATE INDEX IF NOT EXISTS idx_writing_user_date ON writing_submissions(user_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_user_date ON learning_sessions(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_errors_user_open ON learner_error_patterns(user_id, last_seen_at DESC) WHERE resolved_at IS NULL;

CREATE TABLE IF NOT EXISTS learner_state (
  user_id TEXT PRIMARY KEY,
  state JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
