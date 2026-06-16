import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-coral-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Learn AI</span>
            </div>
            <p className="text-gray-600 max-w-sm">
              A step-by-step course designed for people who want to understand AI without the jargon.
              Go at your own pace, no tech background needed.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Course</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/learn/module/1" className="text-gray-600 hover:text-coral-600 transition-colors">
                  Module 1: What Is AI?
                </Link>
              </li>
              <li>
                <Link href="/learn/module/2" className="text-gray-600 hover:text-coral-600 transition-colors">
                  Module 2: Talking to AI
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-600 hover:text-coral-600 transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">More Tools</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://jass.maxfarnondigital.com" className="text-gray-600 hover:text-coral-600 transition-colors">
                  JASS (Job Support)
                </a>
              </li>
              <li>
                <a href="https://sass.maxfarnondigital.com" className="text-gray-600 hover:text-coral-600 transition-colors">
                  SASS (Skills Assessment)
                </a>
              </li>
              <li>
                <a href="https://maxfarnondigital.com" className="text-gray-600 hover:text-coral-600 transition-colors">
                  Max Farnon Digital
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm text-center">
            &copy; {new Date().getFullYear()} Max Farnon Digital LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
