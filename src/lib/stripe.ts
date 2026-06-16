import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-05-27.dahlia' as any,
  typescript: true,
})

export const PRICES = {
  SINGLE_COURSE: 'price_single_course', // Will be replaced with actual Stripe price ID
  FULL_ACCESS: 'price_full_access', // Will be replaced with actual Stripe price ID
} as const

export const PRICE_AMOUNTS = {
  SINGLE_COURSE: 1999, // $19.99
  FULL_ACCESS: 3499, // $34.99
} as const
