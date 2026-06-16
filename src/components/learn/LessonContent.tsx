'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CheckCircle, ArrowLeft, ArrowRight, Lock } from 'lucide-react'

interface LessonContentProps {
  content: string
  lessonId: string
  moduleOrder: number
  lessonOrder: number
  prevLesson: string | null
  nextLesson: string | null
  quizLink: string | null
  isFree: boolean
}

export function LessonContent({
  content,
  lessonId,
  moduleOrder,
  lessonOrder,
  prevLesson,
  nextLesson,
  quizLink,
  isFree,
}: LessonContentProps) {
  const [completed, setCompleted] = useState(false)

  // For the prototype, we show paid content but with a paywall overlay for non-free lessons
  // In production, this would check auth and purchase status
  const [showPaywall, setShowPaywall] = useState(false)

  async function markComplete() {
    setCompleted(true)
    // In production, this would call the API to save progress
  }

  // If not free and user hasn't paid, show paywall
  // For prototype: we show content but could gate it
  if (!isFree && showPaywall) {
    return (
      <Card variant="bordered" padding="lg" className="text-center my-12">
        <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-coral-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Unlock the full course
        </h2>
        <p className="text-gray-600 max-w-md mx-auto mb-6">
          This lesson is part of the full course. Unlock all modules to continue your AI learning journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button href="/pricing">
            View Pricing
          </Button>
          <Button href="/learn/module/1" variant="outline">
            Try Free Content
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <div>
      {/* Paywall banner for paid content (soft gate for prototype) */}
      {!isFree && (
        <div className="mb-6 bg-coral-50 border border-coral-200 rounded-lg px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-coral-800">
            This is premium content. In production, a valid purchase is required to access this lesson.
          </p>
          <Button href="/pricing" size="sm" variant="secondary">
            Pricing
          </Button>
        </div>
      )}

      {/* Markdown Content */}
      <article className="prose max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </article>

      {/* Mark Complete Button */}
      <div className="mt-12 pt-6 border-t border-gray-100">
        {!completed ? (
          <button
            onClick={markComplete}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            Mark as Complete
          </button>
        ) : (
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <CheckCircle className="w-5 h-5" />
            Lesson completed!
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-8 flex justify-between items-center">
        {prevLesson ? (
          <Button href={prevLesson} variant="ghost">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous Lesson
          </Button>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <Button href={nextLesson}>
            Next Lesson
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : quizLink ? (
          <Button href={quizLink}>
            Take the Quiz
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button href={`/learn/module/${moduleOrder + 1}`} variant="secondary">
            Next Module
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}
