# Learn AI - AI Learning Tool

A beginner-friendly, step-by-step course for people who want to understand AI without the jargon. Built with Next.js, TypeScript, Tailwind CSS, Supabase, and Stripe.

## Project Overview

This is a working prototype for the "Learn AI" product, part of the Max Farnon Digital suite of tools. The course is designed to be non-intimidating and accessible to people of all technical backgrounds.

### Key Features

- **4 Beginner Modules** with complete curriculum content
- **Lesson System** with markdown content rendering and progress tracking
- **Quiz System** with multiple choice and practical exercises
- **Free Tier Access** to Module 1 and first lesson of Module 2
- **Paid Tier Access** to all beginner modules ($19.99) or full access including future modules ($34.99)
- **Progress Dashboard** showing learning progress and earned certificates
- **Certificate Generation** for module completion
- **Stripe Integration** for payment processing
- **Supabase Authentication** with shared auth across MFD products
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Cross-Product Integration** with links to JASS, SASS, and BOSS

## Tech Stack

- **Frontend**: Next.js 16+ with App Router, TypeScript, React 19
- **Styling**: Tailwind CSS 4+
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Content**: Markdown with react-markdown
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- Supabase account
- Stripe account

### Installation

1. Clone the repository
2. Install dependencies: `pnpm install`
3. Copy `.env.example` to `.env.local` and fill in your credentials
4. Run dev server: `pnpm dev`
5. Open http://localhost:3000

## Database Setup

Run the migration in `supabase/migrations/001_create_learn_tables.sql` to set up the database schema.

## Curriculum

4 beginner modules covering AI fundamentals, chatbots, everyday applications, and career uses. Each module has lessons, quizzes, and certificates.

## Pricing

- Free: Module 1 + first lesson of Module 2
- Beginner Course: $19.99 (all 4 modules)
- Full Access: $34.99 (all current and future modules)

## Known Limitations (Prototype)

- Progress tracking is mocked
- Quiz attempts not persisted
- Certificates not generated as PDFs
- Payment processing wired but not fully tested
- Email notifications not implemented

## Deployment

Deploy to Vercel with environment variables configured.

## Related Products

- JASS (Job Application Support System)
- SASS (Skills Assessment Support System)
- BOSS (Business Owner Support System)

## License

Proprietary. Max Farnon Digital LLC.
