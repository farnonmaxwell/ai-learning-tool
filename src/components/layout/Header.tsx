'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ChevronDown, BookOpen } from 'lucide-react'
import { ProductSwitcher } from './ProductSwitcher'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productSwitcherOpen, setProductSwitcherOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-coral-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Learn AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/learn/dashboard" className="text-gray-600 hover:text-coral-600 transition-colors font-medium">
              My Learning
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-coral-600 transition-colors font-medium">
              Pricing
            </Link>
            <div className="relative">
              <button
                onClick={() => setProductSwitcherOpen(!productSwitcherOpen)}
                className="flex items-center gap-1 text-gray-600 hover:text-coral-600 transition-colors font-medium"
              >
                MFD Tools
                <ChevronDown className="w-4 h-4" />
              </button>
              {productSwitcherOpen && (
                <ProductSwitcher onClose={() => setProductSwitcherOpen(false)} />
              )}
            </div>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-gray-600 hover:text-coral-600 transition-colors font-medium"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="bg-coral-600 hover:bg-coral-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Start Free
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-3">
              <Link href="/learn/dashboard" className="text-gray-600 hover:text-coral-600 font-medium py-2">
                My Learning
              </Link>
              <Link href="/pricing" className="text-gray-600 hover:text-coral-600 font-medium py-2">
                Pricing
              </Link>
              <Link href="/login" className="text-gray-600 hover:text-coral-600 font-medium py-2">
                Log In
              </Link>
              <Link
                href="/signup"
                className="bg-coral-600 hover:bg-coral-700 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors"
              >
                Start Free
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
