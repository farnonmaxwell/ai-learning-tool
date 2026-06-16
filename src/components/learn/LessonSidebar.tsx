'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle, Circle, Lock, ChevronLeft, Menu, X } from 'lucide-react'
import type { CurriculumModule } from '@/data/curriculum'

interface LessonSidebarProps {
  module: CurriculumModule
  currentLessonOrder: number
}

export function LessonSidebar({ module, currentLessonOrder }: LessonSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Module title */}
      <div className="p-4 border-b border-gray-100">
        <Link
          href={`/learn/module/${module.order}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-coral-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to module
        </Link>
        <h2 className="font-semibold text-gray-900 mt-2 text-sm">
          Module {module.order}: {module.title}
        </h2>
      </div>

      {/* Lesson list */}
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {module.lessons.map((lesson) => {
            const isCurrent = lesson.order === currentLessonOrder
            const isPast = lesson.order < currentLessonOrder

            return (
              <li key={lesson.id}>
                <Link
                  href={`/learn/module/${module.order}/lesson/${lesson.order}`}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isCurrent
                      ? 'bg-coral-50 text-coral-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {isPast ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : isCurrent ? (
                    <Circle className="w-4 h-4 text-coral-600 flex-shrink-0 fill-coral-600" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  )}
                  <span className="truncate">{lesson.title}</span>
                  {!lesson.is_free && (
                    <Lock className="w-3 h-3 text-gray-300 flex-shrink-0 ml-auto" />
                  )}
                </Link>
              </li>
            )
          })}

          {/* Quiz link */}
          {module.quiz && (
            <li className="pt-2 mt-2 border-t border-gray-100">
              <Link
                href={`/learn/quiz/${module.order}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <CheckCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <span>Quiz</span>
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-4 left-4 z-50 bg-coral-600 text-white p-3 rounded-full shadow-lg"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/20" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 border-r border-gray-100 bg-white sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        {sidebarContent}
      </aside>
    </>
  )
}
