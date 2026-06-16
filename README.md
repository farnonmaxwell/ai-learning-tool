# AI Learning Tool

**AI Learning Tool** is a Next.js application that provides practical AI skills training for professionals.

## Overview

A structured learning path that takes you from AI basics to advanced professional applications. It includes progressive lessons, hands-on exercises, and practical projects.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database/Auth**: Supabase
- **Payments**: Stripe

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/farnonmaxwell/ai-learning-tool.git
   cd ai-learning-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env.local` file with the following variables:

   Required variables:
   - `NEXT_PUBLIC_SUPABASE_URL` - Supabase database URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
   - `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
   - `STRIPE_SECRET_KEY` - Stripe secret key
   - `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
   - `STRIPE_LEARN_SINGLE_PRICE_ID` - Single Module price ID
   - `STRIPE_LEARN_FULL_PRICE_ID` - Full Access price ID
   - `NEXT_PUBLIC_APP_URL` - Application URL

4. **Run the development server**
   ```bash
   npm run dev
   ```

## Stripe Configuration

The application uses the following pricing tiers:

- Single Module: $19.99
- Full Access: $34.99

Make sure to configure the corresponding Price IDs in your Stripe dashboard and `.env.local` file.

## Deployment

This application is designed to be deployed on Vercel or any Next.js-compatible hosting platform. Ensure all environment variables are set in your deployment environment.
