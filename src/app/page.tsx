import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { BookOpen, MessageCircle, Lightbulb, Briefcase, CheckCircle, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-coral-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Learn AI.{' '}
              <span className="text-coral-600">No Tech Background Needed.</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              A step-by-step course designed for people who want to understand AI without the jargon.
              Go at your own pace, start from zero.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/learn/module/1" size="lg">
                Try Module 1 Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button href="/pricing" variant="outline" size="lg">
                View Pricing
              </Button>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              No credit card required. Start learning in under 2 minutes.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* What You'll Learn */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What you will learn</h2>
            <p className="mt-3 text-lg text-gray-600">Four modules that take you from curious to confident</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card variant="bordered" padding="lg" className="hover:border-coral-200 transition-colors">
              <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-coral-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Module 1: What Is AI, Really?</h3>
              <p className="text-gray-600">
                Understand what AI actually is, how it already shows up in your daily life,
                and what it can (and cannot) do. Plain English, no jargon.
              </p>
              <span className="inline-block mt-3 text-sm text-coral-600 font-medium">Free</span>
            </Card>

            <Card variant="bordered" padding="lg" className="hover:border-coral-200 transition-colors">
              <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5 text-coral-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Module 2: Talking to AI</h3>
              <p className="text-gray-600">
                Learn how to have your first conversation with ChatGPT, Claude, or Gemini.
                Discover how to ask good questions and get useful answers.
              </p>
              <span className="inline-block mt-3 text-sm text-gray-500 font-medium">Starts free</span>
            </Card>

            <Card variant="bordered" padding="lg" className="hover:border-coral-200 transition-colors">
              <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="w-5 h-5 text-coral-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Module 3: AI for Everyday Life</h3>
              <p className="text-gray-600">
                Practical ways to use AI for writing emails, doing research, planning trips,
                and understanding AI in the news.
              </p>
              <span className="inline-block mt-3 text-sm text-gray-500 font-medium">Full access</span>
            </Card>

            <Card variant="bordered" padding="lg" className="hover:border-coral-200 transition-colors">
              <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-5 h-5 text-coral-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Module 4: AI for Your Career</h3>
              <p className="text-gray-600">
                Use AI to update your resume, learn new skills, explore side business ideas,
                and understand AI ethics.
              </p>
              <span className="inline-block mt-3 text-sm text-gray-500 font-medium">Full access</span>
            </Card>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Is this for you?</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              You have heard about ChatGPT. You have seen AI in the news. But you are not sure where to start
              or what is actually useful. This course is for you.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
              {[
                'You want to understand AI, not become an engineer',
                'You prefer learning at your own pace',
                'You want practical skills, not theory',
                'You feel behind and want to catch up',
                'You are curious but a little intimidated',
                'You want clear, jargon-free explanations',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-coral-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently asked questions</h2>

          <div className="space-y-6">
            {[
              {
                q: 'Is this really for beginners?',
                a: 'Absolutely. We start from the very basics and explain everything in plain English. No prior tech knowledge needed.',
              },
              {
                q: 'How long does it take to complete?',
                a: 'The beginner course takes most people 4 to 6 hours total, spread across as many sessions as you like. There is no time limit.',
              },
              {
                q: 'Do I need any special software?',
                a: 'No. You just need a web browser and an internet connection. We will show you how to access the free AI tools when the time comes.',
              },
              {
                q: 'Can I go at my own pace?',
                a: 'Yes. Your progress is saved automatically. Come back whenever you want and pick up right where you left off.',
              },
              {
                q: 'What if I get stuck?',
                a: 'Each lesson is designed to be self-contained and clear. If something does not make sense, you can revisit it as many times as you need.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b border-gray-100 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-coral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, fair pricing</h2>
          <p className="text-lg text-gray-600 mb-8">
            Start free. Upgrade when you are ready.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Card variant="bordered" padding="lg">
              <h3 className="text-lg font-semibold text-gray-900">Free</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">$0</p>
              <p className="text-gray-600 mt-2 mb-4">Module 1 + first lesson of Module 2</p>
              <Button href="/learn/module/1" variant="outline" fullWidth>
                Start Free
              </Button>
            </Card>

            <Card variant="bordered" padding="lg" className="border-coral-300 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-coral-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Full Access</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">$34.99</p>
              <p className="text-gray-600 mt-2 mb-4">All modules, current and future</p>
              <Button href="/pricing" fullWidth>
                Get Full Access
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to start?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Module 1 is completely free. No signup required to browse, but create an account to save your progress.
          </p>
          <Button href="/learn/module/1" size="lg">
            Start Module 1 Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  )
}
