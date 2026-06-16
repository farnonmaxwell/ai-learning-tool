import { stripe } from '@/lib/stripe'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const product = searchParams.get('product')

  if (!product || !['single_course', 'full_access'].includes(product)) {
    return NextResponse.json(
      { error: 'Invalid product type' },
      { status: 400 }
    )
  }

  const prices = {
    single_course: 1999, // $19.99
    full_access: 3499, // $34.99
  }

  const price = prices[product as keyof typeof prices]
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product === 'single_course' ? 'Beginner Course' : 'Full Access',
              description:
                product === 'single_course'
                  ? 'All 4 beginner modules with lifetime access'
                  : 'All current and future modules with lifetime access',
            },
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/learn/dashboard?success=true`,
      cancel_url: `${appUrl}/pricing?canceled=true`,
      metadata: {
        product_type: product,
      },
    })

    return NextResponse.json({ sessionId: session.id, url: session.url })
  } catch (error) {
    console.error('Stripe error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
