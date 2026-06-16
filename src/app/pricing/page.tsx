'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StripeCheckoutButton } from '@/components/ui/StripeCheckoutButton'
import { CheckCircle } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Simple, fair pricing</h1>
          <p className="mt-4 text-xl text-gray-600">
            Start free. Pay once when you are ready for more. No subscriptions, no recurring charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <Card variant="bordered" padding="lg">
            <h3 className="text-xl font-semibold text-gray-900">Free</h3>
            <p className="text-4xl font-bold text-gray-900 mt-4">$0</p>
            <p className="text-gray-500 mt-1">No credit card needed</p>

            <ul className="mt-6 space-y-3">
              {[
                'Module 1: What Is AI, Really? (full)',
                'Module 2, Lesson 1: What is a chatbot',
                'Progress tracking',
                'Quiz for Module 1',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/learn/module/1" variant="outline" fullWidth>
                Start Free
              </Button>
            </div>
          </Card>

          {/* Single Course */}
          <Card variant="bordered" padding="lg">
            <h3 className="text-xl font-semibold text-gray-900">Beginner Course</h3>
            <p className="text-4xl font-bold text-gray-900 mt-4">$19.99</p>
            <p className="text-gray-500 mt-1">One-time payment</p>

            <ul className="mt-6 space-y-3">
              {[
                'All 4 beginner modules',
                'All quizzes and assessments',
                'Completion certificates',
                'Lifetime access',
                'Future updates included',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
            <StripeCheckoutButton product="single_course" variant="secondary" fullWidth>
              Get Beginner Course
            </StripeCheckoutButton>
            </div>
          </Card>

          {/* Full Access */}
          <Card variant="bordered" padding="lg" className="border-coral-300 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-coral-600 text-white text-xs font-medium px-3 py-1 rounded-full">
              Best Value
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Full Access</h3>
            <p className="text-4xl font-bold text-gray-900 mt-4">$34.99</p>
            <p className="text-gray-500 mt-1">One-time payment</p>

            <ul className="mt-6 space-y-3">
              {[
                'Everything in Beginner Course',
                'Intermediate modules (when released)',
                'Advanced modules (when released)',
                'Priority access to new content',
                'Lifetime access to all tiers',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
            <StripeCheckoutButton product="full_access" fullWidth>
              Get Full Access
            </StripeCheckoutButton>
            </div>
          </Card>
        </div>

        {/* Money-back guarantee */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Not sure yet? Start with Module 1 for free. No pressure, no upsells.
          </p>
        </div>
      </div>
    </div>
  )
}
