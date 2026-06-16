import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getModule, getAllModules } from '@/data/curriculum'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { BookOpen, Clock, Lock, CheckCircle, ArrowRight } from 'lucide-react'

interface Props {
  params: Promise<{ moduleId: string }>
}

export default async function ModulePage({ params }: Props) {
  const { moduleId } = await params
  const moduleOrder = parseInt(moduleId)
  const module = getModule(moduleOrder)

  if (!module) {
    notFound()
  }

  const isIntermediate = module.tier === 'intermediate'
  const hasLessons = module.lessons.length > 0

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Module Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant={module.tier === 'beginner' ? 'coral' : 'info'}>
            {module.tier === 'beginner' ? 'Beginner' : 'Intermediate'}
          </Badge>
          <span className="text-sm text-gray-500">Module {module.order}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          {module.title}
        </h1>
        <p className="text-lg text-gray-600">{module.description}</p>
      </div>

      {/* Coming Soon for Intermediate */}
      {isIntermediate && (
        <Card variant="bordered" padding="lg" className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon</h2>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            This module is currently being developed. Complete the beginner modules first,
            and this content will be available when you are ready for it.
          </p>
          <Button href="/learn/module/1" variant="secondary">
            Start with Module 1
          </Button>
        </Card>
      )}

      {/* Lesson List for Beginner Modules */}
      {hasLessons && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Lessons</h2>
          {module.lessons.map((lesson, index) => (
            <Link
              key={lesson.id}
              href={`/learn/module/${moduleOrder}/lesson/${lesson.order}`}
              className="block"
            >
              <Card
                variant="bordered"
                padding="md"
                className="hover:border-coral-200 hover:shadow-sm transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-coral-50 rounded-lg flex items-center justify-center text-coral-600 font-semibold group-hover:bg-coral-100 transition-colors">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 group-hover:text-coral-600 transition-colors">
                        {lesson.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="w-3.5 h-3.5" />
                          {lesson.estimated_minutes} min
                        </span>
                        {lesson.is_free && (
                          <Badge variant="success">Free</Badge>
                        )}
                        {!lesson.is_free && (
                          <span className="flex items-center gap-1 text-sm text-gray-400">
                            <Lock className="w-3.5 h-3.5" />
                            Paid
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-coral-500 transition-colors" />
                </div>
              </Card>
            </Link>
          ))}

          {/* Quiz Card */}
          {module.quiz && (
            <Link href={`/learn/quiz/${moduleOrder}`} className="block mt-6">
              <Card
                variant="bordered"
                padding="md"
                className="hover:border-coral-200 hover:shadow-sm transition-all group border-dashed"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-coral-600 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 group-hover:text-coral-600 transition-colors">
                        {module.quiz.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {module.quiz.questions.length} questions, {module.quiz.passing_score}% to pass
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-coral-500 transition-colors" />
                </div>
              </Card>
            </Link>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="mt-12 flex justify-between items-center pt-6 border-t border-gray-100">
        {moduleOrder > 1 && (
          <Button href={`/learn/module/${moduleOrder - 1}`} variant="ghost">
            Previous Module
          </Button>
        )}
        {moduleOrder < 8 && (
          <Button href={`/learn/module/${moduleOrder + 1}`} variant="ghost" className="ml-auto">
            Next Module
          </Button>
        )}
      </div>
    </div>
  )
}
