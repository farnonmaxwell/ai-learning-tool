-- AI Learning Tool Database Schema
-- Prefix: learn_

-- Modules table
CREATE TABLE IF NOT EXISTS learn_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  "order" INTEGER NOT NULL,
  tier TEXT NOT NULL DEFAULT 'beginner' CHECK (tier IN ('beginner', 'intermediate', 'advanced')),
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Lessons table
CREATE TABLE IF NOT EXISTS learn_lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES learn_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content_markdown TEXT,
  video_url TEXT,
  "order" INTEGER NOT NULL,
  estimated_minutes INTEGER DEFAULT 10,
  is_free BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Quizzes table
CREATE TABLE IF NOT EXISTS learn_quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES learn_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  passing_score INTEGER NOT NULL DEFAULT 80,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Quiz questions table
CREATE TABLE IF NOT EXISTS learn_quiz_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID NOT NULL REFERENCES learn_quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'multiple_choice' CHECK (question_type IN ('multiple_choice', 'practical')),
  options_json JSONB,
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- User progress table
CREATE TABLE IF NOT EXISTS learn_user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES learn_lessons(id) ON DELETE CASCADE,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  time_spent_seconds INTEGER DEFAULT 0,
  UNIQUE(user_id, lesson_id)
);

-- Quiz attempts table
CREATE TABLE IF NOT EXISTS learn_quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id UUID NOT NULL REFERENCES learn_quizzes(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  passed BOOLEAN NOT NULL DEFAULT false,
  answers_json JSONB,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Certificates table
CREATE TABLE IF NOT EXISTS learn_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES learn_modules(id) ON DELETE CASCADE,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  cert_number TEXT NOT NULL UNIQUE,
  UNIQUE(user_id, module_id)
);

-- User purchases table (for tracking Stripe purchases)
CREATE TABLE IF NOT EXISTS learn_user_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_payment_intent_id TEXT,
  stripe_session_id TEXT,
  product_type TEXT NOT NULL CHECK (product_type IN ('single_course', 'full_access')),
  amount_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'refunded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_learn_lessons_module ON learn_lessons(module_id);
CREATE INDEX idx_learn_quiz_questions_quiz ON learn_quiz_questions(quiz_id);
CREATE INDEX idx_learn_user_progress_user ON learn_user_progress(user_id);
CREATE INDEX idx_learn_quiz_attempts_user ON learn_quiz_attempts(user_id);
CREATE INDEX idx_learn_certificates_user ON learn_certificates(user_id);
CREATE INDEX idx_learn_user_purchases_user ON learn_user_purchases(user_id);

-- Row Level Security
ALTER TABLE learn_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_user_purchases ENABLE ROW LEVEL SECURITY;

-- Public read access for modules, lessons, quizzes, questions (curriculum is public)
CREATE POLICY "Anyone can view published modules" ON learn_modules
  FOR SELECT USING (is_published = true);

CREATE POLICY "Anyone can view lessons" ON learn_lessons
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view quizzes" ON learn_quizzes
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view quiz questions" ON learn_quiz_questions
  FOR SELECT USING (true);

-- User-specific policies for progress, attempts, certificates, purchases
CREATE POLICY "Users can view own progress" ON learn_user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON learn_user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON learn_user_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own quiz attempts" ON learn_quiz_attempts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quiz attempts" ON learn_quiz_attempts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own certificates" ON learn_certificates
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own certificates" ON learn_certificates
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own purchases" ON learn_user_purchases
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own purchases" ON learn_user_purchases
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own purchases" ON learn_user_purchases
  FOR UPDATE USING (auth.uid() = user_id);
