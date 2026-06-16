export interface Module {
  id: string
  title: string
  description: string | null
  order: number
  tier: 'beginner' | 'intermediate' | 'advanced'
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Lesson {
  id: string
  module_id: string
  title: string
  content_markdown: string | null
  video_url: string | null
  order: number
  estimated_minutes: number
  is_free: boolean
  created_at: string
  updated_at: string
}

export interface Quiz {
  id: string
  module_id: string
  title: string
  passing_score: number
  created_at: string
}

export interface QuizQuestion {
  id: string
  quiz_id: string
  question_text: string
  question_type: 'multiple_choice' | 'practical'
  options_json: { options: string[] } | null
  correct_answer: string
  explanation: string | null
  order: number
  created_at: string
}

export interface UserProgress {
  id: string
  user_id: string
  lesson_id: string
  completed_at: string
  time_spent_seconds: number
}

export interface QuizAttempt {
  id: string
  user_id: string
  quiz_id: string
  score: number
  passed: boolean
  answers_json: Record<string, string> | null
  attempted_at: string
}

export interface Certificate {
  id: string
  user_id: string
  module_id: string
  issued_at: string
  cert_number: string
}

export interface UserPurchase {
  id: string
  user_id: string
  stripe_payment_intent_id: string | null
  stripe_session_id: string | null
  product_type: 'single_course' | 'full_access'
  amount_cents: number
  status: 'pending' | 'completed' | 'refunded'
  created_at: string
}

export interface ModuleWithLessons extends Module {
  lessons: Lesson[]
  quiz: Quiz | null
}

export interface LessonWithModule extends Lesson {
  module: Module
}
