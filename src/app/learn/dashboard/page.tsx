'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { getAllModules, getBeginnerModules } from '@/data/curriculum'
import { BookOpen, Award, Clock, ArrowRight, CheckCircle } from 'lucide-react'

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const beginnerModules = getBeginnerModules()
  const allModules = getAllModules()

  // Mock progress data for prototype
  const mockProgress = {
    completedLessons: 3,
    totalLessons: 16,
    completedModules: 0,
    passedQuizzes: 0,
  }

  const progressPercent = Math.round((mockProgress.completedLessons / mockProgress.totalLessons) * 100)

  if (!mounted) return null

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Learning Dashboard</h1>
        <p className="text-lg text-gray-600">Track your progress through the AI learning course</p>
      </div>

      {/* Overall Progress */}
      <Card variant="elevated" padding="lg" className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Overall Progress</h2>
            <ProgressBar
              value={mockProgress.completedLessons}
              max={mockProgress.totalLessons}
              showLabel
              size="lg"
            />
            <p className="text-sm text-gray-600 mt-3">
              {mockProgress.completedLessons} of {mockProgress.totalLessons} lessons completed
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-coral-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="w-5 h-5 text-coral-600" />
                <span className="text-sm text-gray-600">Lessons</span>
              </div>
              <p className="text-2xl font-bold text-coral-600">
                {mockProgress.completedLessons}/{mockProgress.totalLessons}
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Quizzes</span>
              </div>
              <p className="text-2xl font-bold text-green-600">
                {mockProgress.passedQuizzes}/{beginnerModules.length}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Continue Learning */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Continue where you left off</h2>
        <Link href="/learn/module/1/lesson/1" className="block">
          <Card
            variant="bordered"
            padding="lg"
            className="hover:border-coral-200 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-coral-600 transition-colors">
                  Module 1, Lesson 1: AI in Plain English
                </h3>
                <p className="text-sm text-gray-600 mt-1">Estimated time: 8 minutes</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-coral-500 transition-colors" />
            </div>
          </Card>
        </Link>
      </div>

      {/* Module Progress */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {beginnerModules.map((module) => {
            const completedLessons = module.lessons.length > 0 ? 1 : 0 // Mock data
            const totalLessons = module.lessons.length
            const moduleProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

            return (
              <Link key={module.id} href={`/learn/module/${module.order}`} className="block">
                <Card
                  variant="bordered"
                  padding="lg"
                  className="hover:border-coral-200 hover:shadow-md transition-all group h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 group-hover:text-coral-600 transition-colors">
                      Module {module.order}: {module.title}
                    </h3>
                    {moduleProgress === 100 && (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{module.description}</p>
                  <div className="mb-3">
                    <ProgressBar value={moduleProgress} size="sm" />
                  </div>
                  <p className="text-xs text-gray-500">
                    {completedLessons} of {totalLessons} lessons
                  </p>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Certificates */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Certificates</h2>
        {mockProgress.passedQuizzes === 0 ? (
          <Card variant="bordered" padding="lg" className="text-center">
            <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">
              Complete quizzes to earn certificates. You will see them here once you pass.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {beginnerModules.slice(0, mockProgress.passedQuizzes).map((module) => (
              <Card key={module.id} variant="elevated" padding="lg" className="text-center">
                <Award className="w-12 h-12 text-coral-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-1">
                  Module {module.order} Complete
                </h3>
                <p className="text-sm text-gray-600 mb-4">{module.title}</p>
                <Button href={`/learn/certificates/${module.order}`} size="sm" variant="secondary">
                  View Certificate
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Upgrade CTA */}
      <Card variant="bordered" padding="lg" className="bg-coral-50 border-coral-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Ready for more?</h3>
            <p className="text-gray-600">
              Unlock all modules and get access to intermediate and advanced content.
            </p>
          </div>
          <Button href="/pricing">Upgrade Now</Button>
        </div>
      </Card>
    </div>
  )
}
