import { notFound } from 'next/navigation'
import { getModule, getLesson } from '@/data/curriculum'
import { LessonContent } from '@/components/learn/LessonContent'
import { LessonSidebar } from '@/components/learn/LessonSidebar'

interface Props {
  params: Promise<{ moduleId: string; lessonId: string }>
}

export default async function LessonPage({ params }: Props) {
  const { moduleId, lessonId } = await params
  const moduleOrder = parseInt(moduleId)
  const lessonOrder = parseInt(lessonId)

  const module = getModule(moduleOrder)
  if (!module) notFound()

  const lesson = module.lessons.find(l => l.order === lessonOrder)
  if (!lesson) notFound()

  const totalLessons = module.lessons.length
  const currentIndex = lessonOrder
  const progressPercent = Math.round((currentIndex / totalLessons) * 100)

  const prevLesson = lessonOrder > 1 ? `/learn/module/${moduleOrder}/lesson/${lessonOrder - 1}` : null
  const nextLesson = lessonOrder < totalLessons ? `/learn/module/${moduleOrder}/lesson/${lessonOrder + 1}` : null
  const quizLink = lessonOrder === totalLessons && module.quiz ? `/learn/quiz/${moduleOrder}` : null

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <LessonSidebar
        module={module}
        currentLessonOrder={lessonOrder}
      />

      {/* Main Content */}
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Module {moduleOrder}: {module.title}</span>
            <span>{progressPercent}% complete</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-coral-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Video Placeholder */}
        {lesson.video_url && (
          <div className="mb-8 aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
            <p className="text-gray-500">Video content will appear here</p>
          </div>
        )}

        {/* Lesson Content */}
        <LessonContent
          content={lesson.content_markdown || ''}
          lessonId={lesson.id}
          moduleOrder={moduleOrder}
          lessonOrder={lessonOrder}
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          quizLink={quizLink}
          isFree={lesson.is_free}
        />
      </div>
    </div>
  )
}
