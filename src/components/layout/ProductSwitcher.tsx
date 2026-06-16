'use client'

import { useEffect, useRef } from 'react'
import { Briefcase, Target, Lightbulb, Users, Heart, BookOpen } from 'lucide-react'

const products = [
  {
    name: 'JASS',
    description: 'Job Application Support',
    color: 'bg-blue-500',
    icon: Briefcase,
    url: 'https://jass.maxfarnondigital.com',
  },
  {
    name: 'SASS',
    description: 'Skills Assessment Support',
    color: 'bg-green-500',
    icon: Target,
    url: 'https://sass.maxfarnondigital.com',
  },
  {
    name: 'BOSS',
    description: 'Business Owner Support',
    color: 'bg-amber-500',
    icon: Lightbulb,
    url: 'https://boss.maxfarnondigital.com',
  },
  {
    name: 'MENTOR',
    description: 'Mentorship Platform',
    color: 'bg-purple-500',
    icon: Users,
    url: 'https://mentor.maxfarnondigital.com',
  },
  {
    name: 'LEGACY',
    description: 'Life Story Preservation',
    color: 'bg-teal-500',
    icon: Heart,
    url: 'https://legacy.maxfarnondigital.com',
  },
  {
    name: 'Learn AI',
    description: 'AI Learning Course',
    color: 'bg-coral-600',
    icon: BookOpen,
    url: '/',
    current: true,
  },
]

interface ProductSwitcherProps {
  onClose: () => void
}

export function ProductSwitcher({ onClose }: ProductSwitcherProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
    >
      <div className="px-4 py-2 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Max Farnon Digital
        </p>
      </div>
      <div className="py-1">
        {products.map((product) => {
          const Icon = product.icon
          return (
            <a
              key={product.name}
              href={product.url}
              className={`flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                product.current ? 'bg-coral-50' : ''
              }`}
            >
              <div className={`w-8 h-8 ${product.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {product.name}
                  {product.current && (
                    <span className="ml-2 text-xs text-coral-600 font-normal">(current)</span>
                  )}
                </p>
                <p className="text-xs text-gray-500">{product.description}</p>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
