'use client'

import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Button } from './Button'

interface StripeCheckoutButtonProps {
  product: 'single_course' | 'full_access'
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export function StripeCheckoutButton({
  product,
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth,
}: StripeCheckoutButtonProps) {
  const [loading, setLoading] = useState(false)

  async function handleCheckout() {
    setLoading(true)

    try {
      const response = await fetch(`/api/stripe/checkout?product=${product}`)
      const data = await response.json()

      if (!data.sessionId) {
        throw new Error('Failed to create checkout session')
      }

      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      if (!stripe) {
        throw new Error('Failed to load Stripe')
      }

      const result = await (stripe as any).redirectToCheckout({
        sessionId: data.sessionId,
      })

      if (result.error) {
        throw new Error(result.error.message)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Failed to start checkout. Please try again.')
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coral-500 disabled:opacity-50 disabled:cursor-not-allowed ${
        variant === 'primary'
          ? 'bg-coral-600 hover:bg-coral-700 text-white shadow-sm'
          : variant === 'secondary'
            ? 'bg-coral-50 hover:bg-coral-100 text-coral-700 border border-coral-200'
            : variant === 'outline'
              ? 'border-2 border-gray-200 hover:border-coral-300 text-gray-700 hover:text-coral-600'
              : 'text-gray-600 hover:text-coral-600 hover:bg-gray-50'
      } ${
        size === 'sm'
          ? 'px-3 py-1.5 text-sm'
          : size === 'md'
            ? 'px-5 py-2.5 text-base'
            : 'px-8 py-3.5 text-lg'
      } ${fullWidth ? 'w-full' : ''} ${className || ''}`}
    >
      {loading ? 'Processing...' : children}
    </button>
  )
}
