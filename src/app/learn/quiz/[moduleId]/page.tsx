import { notFound } from 'next/navigation'
import { getModule } from '@/data/curriculum'
import { QuizRunner } from '@/components/learn/QuizRunner'

interface Props {
  params: Promise<{ moduleId: string }>
}

export default async function QuizPage({ params }: Props) {
  const { moduleId } = await params
  const moduleOrder = parseInt(moduleId)
  const module = getModule(moduleOrder)

  if (!module || !module.quiz) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <QuizRunner
        quiz={module.quiz}
        moduleOrder={moduleOrder}
        moduleTitle={module.title}
      />
    </div>
  )
}
