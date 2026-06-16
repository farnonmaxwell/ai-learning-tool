import { Module, Lesson, Quiz, QuizQuestion } from '@/types/database'

// Static curriculum data used for rendering when Supabase is not connected
// This serves as both seed data and fallback

export interface CurriculumModule {
  id: string
  title: string
  description: string
  order: number
  tier: 'beginner' | 'intermediate' | 'advanced'
  is_published: boolean
  lessons: CurriculumLesson[]
  quiz: CurriculumQuiz | null
}

export interface CurriculumLesson {
  id: string
  module_id: string
  title: string
  content_markdown: string
  video_url: string | null
  order: number
  estimated_minutes: number
  is_free: boolean
}

export interface CurriculumQuiz {
  id: string
  module_id: string
  title: string
  passing_score: number
  questions: CurriculumQuizQuestion[]
}

export interface CurriculumQuizQuestion {
  id: string
  quiz_id: string
  question_text: string
  question_type: 'multiple_choice' | 'practical'
  options_json: { options: string[] } | null
  correct_answer: string
  explanation: string
  order: number
}

export const curriculum: CurriculumModule[] = [
  {
    id: 'mod-1',
    title: 'What Is AI, Really?',
    description: 'Understand what AI actually is, how it already shows up in your daily life, and what it can and cannot do.',
    order: 1,
    tier: 'beginner',
    is_published: true,
    lessons: [
      {
        id: 'les-1-1',
        module_id: 'mod-1',
        title: 'AI in Plain English',
        video_url: null,
        order: 1,
        estimated_minutes: 8,
        is_free: true,
        content_markdown: `# AI in Plain English

## What is Artificial Intelligence?

Let's start with the simplest possible explanation. **Artificial Intelligence (AI)** is software that can do things we normally think require human thinking, like recognizing faces in photos, understanding spoken words, or writing text.

That's it. No magic, no sentient robots, no science fiction. Just software that's gotten really good at certain tasks.

## A helpful way to think about it

Think of AI like a very fast, very dedicated student. You give it millions of examples of something (like photos of cats), and it learns the patterns. After enough examples, it can recognize a cat in a photo it has never seen before.

It did not "understand" what a cat is the way you do. It learned statistical patterns. But the result looks intelligent, which is why we call it artificial intelligence.

## The key distinction

There are two types of AI you will hear about:

**Narrow AI (what we have today):** Software that's excellent at one specific task. Your phone's face recognition, Netflix recommendations, Google Translate. These are all narrow AI. They do one thing well.

**General AI (what we do not have):** A system that could think, learn, and reason about anything, like a human can. This does not exist yet, and most experts say it is still far away.

When people talk about AI in the news, they almost always mean narrow AI. The tools you will learn to use in this course are all narrow AI, and they are incredibly useful.

## Why this matters to you

AI is not something happening in a distant lab. It is already part of your daily life, and it is becoming more present every month. Understanding what it is (and what it is not) puts you in a much better position to:

- Use it to save time and effort
- Recognize when it is being used on you
- Make informed decisions about AI tools
- Feel confident in conversations about technology

In the next lesson, we will look at all the places AI already shows up in your everyday routine. You might be surprised how much you already interact with it.`,
      },
      {
        id: 'les-1-2',
        module_id: 'mod-1',
        title: 'How AI Is Already in Your Daily Life',
        video_url: null,
        order: 2,
        estimated_minutes: 10,
        is_free: true,
        content_markdown: `# How AI Is Already in Your Daily Life

## You are already using AI

Here is something that surprises most people: you have been using AI for years. You just did not know it was called that. Let's look at the AI you interact with every single day.

## Your phone

**Voice assistants** like Siri, Google Assistant, and Alexa use AI to understand your spoken words and figure out what you are asking for. When you say "Hey Siri, what's the weather?" the AI is doing two things: converting your speech to text, then understanding what you mean.

**Autocorrect and predictive text** use AI to guess what word you are typing next. That is why your phone sometimes suggests oddly specific phrases; it has learned your patterns.

**Face unlock** uses AI to recognize your face from different angles, in different lighting, even if you are wearing glasses.

## Email

**Spam filters** are one of the oldest uses of AI. Gmail's spam filter catches over 99.9% of spam using AI that learned from billions of examples of spam vs. legitimate email.

**Smart replies** in Gmail ("Thanks!", "Sounds good!", "I'll look into it") are generated by AI that reads the incoming email and suggests appropriate short responses.

## Streaming and shopping

**Netflix, Spotify, and YouTube** all use AI to recommend what you might want to watch, listen to, or buy next. When Netflix says "Because you watched..." that is AI analyzing your viewing patterns and comparing them to millions of other users.

**Amazon's product recommendations** work the same way. "Customers who bought this also bought..." is AI finding patterns in purchasing behavior.

## Navigation

**Google Maps and Waze** use AI to predict traffic patterns, suggest faster routes, and estimate arrival times. The AI processes data from millions of phones on the road to understand traffic flow in real time.

## Social media

**Facebook and Instagram feeds** are sorted by AI that predicts which posts you are most likely to engage with. The AI learns from every like, comment, and scroll.

## The point

You have been trusting AI with important tasks for years: protecting your email, navigating your commute, choosing your entertainment. The difference now is that new AI tools let you interact with them directly, using plain language, to get help with almost anything.

That is what we will explore in Module 2. But first, let's set some realistic expectations about what AI can and cannot do.`,
      },
      {
        id: 'les-1-3',
        module_id: 'mod-1',
        title: 'What AI Can and Cannot Do',
        video_url: null,
        order: 3,
        estimated_minutes: 10,
        is_free: true,
        content_markdown: `# What AI Can and Cannot Do

## Setting realistic expectations

One of the biggest problems with AI coverage in the news is that it swings between two extremes: "AI will solve everything" and "AI will destroy everything." Neither is true. Let's look at what today's AI is genuinely good at, and where it falls short.

## What AI does well

**Processing large amounts of text:** AI can read, summarize, and write text much faster than any human. It can draft emails, summarize long documents, and explain complex topics in simple language.

**Pattern recognition:** AI excels at finding patterns in data. This is why it is good at recommendations, spam detection, and image recognition.

**Translation:** Modern AI translation is remarkably good for common language pairs. It is not perfect, but it is useful for understanding the gist of something.

**Answering questions:** AI chatbots can answer a wide range of questions by drawing on the text they were trained on. For factual, well-documented topics, they are often quite accurate.

**Generating creative content:** AI can write stories, poems, marketing copy, and even code. The quality varies, but it is often a useful starting point.

**Repetitive tasks:** Anything that involves doing the same type of task over and over (sorting, categorizing, reformatting) is a great fit for AI.

## What AI does poorly

**Being consistently accurate:** AI can and does make mistakes. It can state incorrect information with complete confidence. This is sometimes called "hallucination." You should always verify important facts.

**Understanding context the way humans do:** AI does not truly "understand" anything. It predicts likely responses based on patterns. This means it can miss nuance, sarcasm, or cultural context.

**Making judgment calls:** AI cannot tell you whether you should take a new job, end a relationship, or move to a new city. It can help you think through options, but the judgment is yours.

**Accessing real-time information:** Most AI tools were trained on data up to a certain date. They may not know about very recent events (though some tools now include web search).

**Keeping secrets:** Do not share sensitive personal information (passwords, financial details, medical records) with AI chatbots unless you are using a tool specifically designed for that purpose.

**Replacing human connection:** AI can simulate conversation, but it is not a substitute for real human relationships, professional advice, or emotional support.

## The right mindset

Think of AI as a very capable assistant with some significant limitations. It is best used as a tool to help you think, draft, research, and organize, not as an authority you blindly trust.

The people who get the most value from AI are those who:
- Use it as a starting point, not a final answer
- Verify important information from other sources
- Treat it as a thinking partner, not an oracle
- Stay curious and experiment

You now have a solid foundation for understanding what AI is. In the next module, we will get hands-on and learn how to actually talk to an AI chatbot.`,
      },
    ],
    quiz: {
      id: 'quiz-1',
      module_id: 'mod-1',
      title: 'Module 1 Quiz: What Is AI?',
      passing_score: 80,
      questions: [
        {
          id: 'q-1-1',
          quiz_id: 'quiz-1',
          question_text: 'What type of AI exists today?',
          question_type: 'multiple_choice',
          options_json: { options: ['General AI that can think like a human', 'Narrow AI that excels at specific tasks', 'Conscious AI with emotions', 'AI that can do everything better than humans'] },
          correct_answer: 'Narrow AI that excels at specific tasks',
          explanation: 'Today\'s AI is "narrow" AI, meaning it is designed to be very good at specific tasks (like recognizing images or generating text) rather than thinking generally like a human.',
          order: 1,
        },
        {
          id: 'q-1-2',
          quiz_id: 'quiz-1',
          question_text: 'Which of these is an example of AI you likely use every day?',
          question_type: 'multiple_choice',
          options_json: { options: ['A calculator app', 'Email spam filters', 'A flashlight app', 'An alarm clock'] },
          correct_answer: 'Email spam filters',
          explanation: 'Email spam filters use AI to analyze incoming messages and determine which ones are spam. They learn from billions of examples to get better over time.',
          order: 2,
        },
        {
          id: 'q-1-3',
          quiz_id: 'quiz-1',
          question_text: 'What is "hallucination" in the context of AI?',
          question_type: 'multiple_choice',
          options_json: { options: ['When AI has a visual glitch', 'When AI states incorrect information confidently', 'When AI refuses to answer', 'When AI crashes'] },
          correct_answer: 'When AI states incorrect information confidently',
          explanation: 'AI hallucination refers to when an AI tool generates information that sounds plausible but is actually incorrect. This is why you should always verify important facts.',
          order: 3,
        },
        {
          id: 'q-1-4',
          quiz_id: 'quiz-1',
          question_text: 'What is the best way to think about AI?',
          question_type: 'multiple_choice',
          options_json: { options: ['An all-knowing oracle', 'A capable assistant with limitations', 'A replacement for human thinking', 'Something to be afraid of'] },
          correct_answer: 'A capable assistant with limitations',
          explanation: 'AI is most useful when treated as a capable assistant that can help you think, draft, and research, while recognizing its limitations and verifying important information.',
          order: 4,
        },
        {
          id: 'q-1-5',
          quiz_id: 'quiz-1',
          question_text: 'Which of these is something AI does NOT do well?',
          question_type: 'multiple_choice',
          options_json: { options: ['Summarizing long documents', 'Making personal life decisions for you', 'Translating between languages', 'Finding patterns in data'] },
          correct_answer: 'Making personal life decisions for you',
          explanation: 'AI cannot make judgment calls about your personal life. It can help you think through options, but decisions about relationships, career changes, and life choices require human judgment.',
          order: 5,
        },
      ],
    },
  },
  {
    id: 'mod-2',
    title: 'Talking to AI',
    description: 'Learn how to have your first conversation with an AI chatbot, ask good questions, and get useful answers.',
    order: 2,
    tier: 'beginner',
    is_published: true,
    lessons: [
      {
        id: 'les-2-1',
        module_id: 'mod-2',
        title: 'What Is a Chatbot / LLM',
        video_url: null,
        order: 1,
        estimated_minutes: 8,
        is_free: true,
        content_markdown: `# What Is a Chatbot / LLM

## The tools everyone is talking about

You have probably heard of ChatGPT, Claude, or Gemini. These are AI chatbots powered by something called a **Large Language Model (LLM)**. Let's break down what that means in plain language.

## Large Language Model, explained simply

A Large Language Model is a piece of software that has read an enormous amount of text (books, websites, articles, conversations) and learned the patterns of how language works. When you type something to it, it predicts what words should come next based on all those patterns.

Think of it like this: if someone showed you the beginning of a thousand different thank-you notes, you would start to notice patterns. You would know that "Thank you for the lovely" is probably followed by "gift" or "dinner" or "flowers." LLMs do this at a massive scale, with trillions of words.

## The main chatbots you should know about

**ChatGPT** (by OpenAI): The most well-known AI chatbot. Free to use with a basic account. Available at chat.openai.com.

**Claude** (by Anthropic): Known for being thoughtful and good at longer, more nuanced conversations. Available at claude.ai.

**Gemini** (by Google): Google's AI chatbot, integrated into many Google products. Available at gemini.google.com.

All three are free to try. They each have paid tiers with extra features, but the free versions are more than enough to get started.

## How they work (the simple version)

1. You type a message (called a "prompt")
2. The AI reads your message and predicts the most helpful response
3. It generates that response word by word
4. You can continue the conversation, ask follow-up questions, or start fresh

## Important things to know

- These tools do not search the internet in real time (though some have that feature enabled)
- They do not remember conversations between sessions (unless you use a feature that saves them)
- They are not connected to your personal data unless you explicitly share it
- They can be wrong, so treat their answers as a starting point, not gospel

## Which one should you use?

For beginners, any of the three will work well. ChatGPT is the most popular and has the most tutorials available online. Claude tends to give more detailed, careful answers. Gemini integrates well if you already use Google products.

Our recommendation: start with whichever one feels most accessible to you. In the next lesson, we will walk through your very first conversation step by step.`,
      },
      {
        id: 'les-2-2',
        module_id: 'mod-2',
        title: 'Your First Conversation',
        video_url: null,
        order: 2,
        estimated_minutes: 12,
        is_free: false,
        content_markdown: `# Your First Conversation

## Let's actually do this

This lesson is going to walk you through having your very first conversation with an AI chatbot. We will use ChatGPT as our example, but the process is nearly identical for Claude or Gemini.

## Step 1: Get to the chatbot

1. Open your web browser (Chrome, Safari, Firefox, Edge)
2. Go to **chat.openai.com**
3. Click "Sign up" to create a free account (you can use your email or Google account)
4. Once logged in, you will see a text box at the bottom of the screen

That text box is where you type your messages to the AI.

## Step 2: Say hello

Type something simple to start. Here are some good first messages:

- "Hi, I'm new to using AI. Can you tell me what you can help me with?"
- "Hello! Can you explain what you do in simple terms?"
- "I've never used a chatbot before. What should I know?"

Press Enter (or click the send button) and wait a moment. The AI will respond.

## Step 3: Ask a real question

Now try asking something you are genuinely curious about. Here are some ideas:

- "Can you explain how solar panels work in simple terms?"
- "What are some easy dinner recipes using chicken and rice?"
- "Can you help me write a thank-you note to my neighbor?"

## Step 4: Have a conversation

The powerful thing about these chatbots is that they remember what you said earlier in the same conversation. So you can follow up:

- "Can you make that simpler?"
- "What about vegetarian options?"
- "Can you make the thank-you note a bit more formal?"

## What to expect

- The AI will respond in full sentences and paragraphs
- Responses usually take 2 to 10 seconds
- You can ask follow-up questions without repeating context
- If you do not like an answer, you can ask for a different version
- You can start a new conversation at any time

## Common first reactions

**"It sounds so human!"** Yes, that is by design. Remember, it learned from human writing. But it is not human, and it does not have feelings or opinions.

**"How does it know so much?"** It was trained on a huge amount of text. It is drawing on patterns from all that reading.

**"Can I break it?"** No. You cannot damage the AI by asking it something wrong or silly. Experiment freely.

## Your turn

Before moving to the next lesson, try having at least one real conversation with a chatbot. Ask it something you are genuinely curious about. Notice how it responds, and try asking a follow-up question.

The more you practice, the more natural it will feel.`,
      },
      {
        id: 'les-2-3',
        module_id: 'mod-2',
        title: 'The Art of Asking Good Questions',
        video_url: null,
        order: 3,
        estimated_minutes: 12,
        is_free: false,
        content_markdown: `# The Art of Asking Good Questions

## Why how you ask matters

The quality of what you get from AI depends heavily on how you ask. This is not about using special codes or technical language. It is about being clear and specific, the same skills that help in any conversation.

## The basic structure of a good prompt

A good prompt usually includes:

1. **What you want** (the task)
2. **Context** (relevant background)
3. **Format** (how you want the answer)

Here is an example:

**Vague:** "Tell me about exercise."
**Better:** "I'm a beginner who hasn't exercised in years. Can you suggest a simple 15-minute morning routine I can do at home without any equipment?"

See the difference? The second version tells the AI exactly what you need, your situation, and your constraints.

## Five tips for better prompts

### 1. Be specific about what you want

Instead of: "Help me with my email"
Try: "Can you help me write a polite email to my landlord asking about when the heating will be fixed?"

### 2. Give relevant context

Instead of: "Write me a cover letter"
Try: "I'm applying for an administrative assistant position at a local hospital. I have 10 years of experience in office management. Can you write a cover letter that highlights my organizational skills?"

### 3. Specify the format

Instead of: "Give me recipe ideas"
Try: "Give me 5 quick dinner ideas that take less than 30 minutes. List them as bullet points with the main ingredients."

### 4. Tell it who the audience is

Instead of: "Explain blockchain"
Try: "Explain blockchain to someone who has never heard of it before. Use everyday analogies and avoid technical terms."

### 5. Ask for revisions

If the first answer is not quite right, say so:
- "That's good, but can you make it shorter?"
- "Can you make the tone more casual?"
- "I liked the first point but not the second. Can you replace it?"

## Examples of great prompts

**For writing help:**
"I need to write a birthday message for my sister who just turned 60. She has a good sense of humor and loves gardening. Can you give me 3 options, ranging from funny to heartfelt?"

**For research:**
"I'm thinking about getting a heat pump for my house. Can you explain the pros and cons in simple terms? My house is a 3-bedroom in Pennsylvania and my current heating is oil."

**For planning:**
"I'm planning a 5-day trip to London for two people in September. We enjoy history and good food but don't want to rush. Can you suggest a relaxed itinerary?"

## The golden rule

If you would need to ask a human follow-up questions to give you a good answer, the AI probably needs that information too. Give it upfront, and you will get much better results on the first try.`,
      },
      {
        id: 'les-2-4',
        module_id: 'mod-2',
        title: 'Common Mistakes and How to Fix Them',
        video_url: null,
        order: 4,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Common Mistakes and How to Fix Them

## Learning from what goes wrong

Everyone makes these mistakes when they start using AI chatbots. Knowing about them in advance will save you frustration and help you get better results faster.

## Mistake 1: Being too vague

**The problem:** "Help me with my resume."
**Why it fails:** The AI does not know what kind of help you need, what job you are applying for, or what your background is.
**The fix:** "I'm updating my resume for a project manager role. I have 15 years of experience in construction. Can you suggest 5 strong bullet points for my most recent position?"

## Mistake 2: Treating AI answers as absolute truth

**The problem:** Copying an AI response without checking it.
**Why it fails:** AI can confidently state incorrect information. It might cite sources that do not exist or give outdated advice.
**The fix:** Use AI as a starting point. For anything important (medical, legal, financial), verify with official sources or professionals.

## Mistake 3: Giving up after one bad answer

**The problem:** The first response is not what you wanted, so you abandon the tool.
**Why it fails:** AI often needs refinement. The first answer is rarely perfect.
**The fix:** Tell the AI what was wrong and ask it to try again. "That's too formal. Can you rewrite it in a more casual, friendly tone?" This back-and-forth is normal and expected.

## Mistake 4: Asking multiple unrelated questions at once

**The problem:** "Can you help me plan a trip, also write a birthday card, and explain how my pension works?"
**Why it fails:** The AI will try to address everything at once, usually doing a mediocre job on each.
**The fix:** One topic per conversation. Start a new chat for each separate task.

## Mistake 5: Sharing sensitive personal information

**The problem:** Pasting your full bank statement, social security number, or medical records into a chatbot.
**Why it fails:** While major AI companies have privacy policies, it is best practice to avoid sharing highly sensitive data.
**The fix:** Keep sensitive details out. Instead of pasting your full bank statement, describe your situation: "I have about $3,000 in monthly expenses and $4,500 in income. How should I budget?"

## Mistake 6: Expecting AI to make decisions for you

**The problem:** "Should I quit my job?"
**Why it fails:** AI cannot know your full situation, values, financial needs, or emotional state.
**The fix:** Ask AI to help you think through the decision: "I'm considering leaving my job. Can you help me create a pros and cons list? Here's my situation..."

## Mistake 7: Not using follow-up questions

**The problem:** Accepting the first answer even when it is not quite right.
**Why it fails:** You miss out on the most powerful feature of AI chatbots: the ability to refine and iterate.
**The fix:** Always feel free to say:
- "Can you explain that more simply?"
- "Give me a different example."
- "That's close, but I need it to be more [specific/brief/detailed]."

## The learning curve is short

Most people feel comfortable with AI chatbots within a few conversations. The key is to experiment, not worry about getting it "right" the first time, and remember that you cannot break anything. Every conversation is a chance to practice.`,
      },
    ],
    quiz: {
      id: 'quiz-2',
      module_id: 'mod-2',
      title: 'Module 2 Quiz: Talking to AI',
      passing_score: 80,
      questions: [
        {
          id: 'q-2-1',
          quiz_id: 'quiz-2',
          question_text: 'What does LLM stand for?',
          question_type: 'multiple_choice',
          options_json: { options: ['Large Learning Machine', 'Large Language Model', 'Logical Language Module', 'Linear Learning Method'] },
          correct_answer: 'Large Language Model',
          explanation: 'LLM stands for Large Language Model. It refers to AI systems trained on vast amounts of text that can understand and generate human language.',
          order: 1,
        },
        {
          id: 'q-2-2',
          quiz_id: 'quiz-2',
          question_text: 'Which of these is the BEST prompt for getting useful help from AI?',
          question_type: 'multiple_choice',
          options_json: { options: ['Help me with cooking', 'Give me a recipe', 'I need a 30-minute vegetarian dinner recipe for 4 people using ingredients I can find at any grocery store', 'Food ideas please'] },
          correct_answer: 'I need a 30-minute vegetarian dinner recipe for 4 people using ingredients I can find at any grocery store',
          explanation: 'The best prompts are specific about what you want, include relevant constraints (time, dietary needs, servings), and give context. This helps the AI give you a genuinely useful answer.',
          order: 2,
        },
        {
          id: 'q-2-3',
          quiz_id: 'quiz-2',
          question_text: 'What should you do if the AI gives you an answer that is not quite right?',
          question_type: 'multiple_choice',
          options_json: { options: ['Give up and try a different tool', 'Accept it anyway', 'Ask the AI to revise it and explain what you want differently', 'Report it as broken'] },
          correct_answer: 'Ask the AI to revise it and explain what you want differently',
          explanation: 'AI chatbots are designed for back-and-forth conversation. Telling the AI what was wrong and asking for a revision is the normal, expected workflow.',
          order: 3,
        },
        {
          id: 'q-2-4',
          quiz_id: 'quiz-2',
          question_text: 'Which of these should you NOT share with an AI chatbot?',
          question_type: 'multiple_choice',
          options_json: { options: ['Your favorite recipes', 'Your social security number', 'Your travel preferences', 'Your writing style preferences'] },
          correct_answer: 'Your social security number',
          explanation: 'Never share highly sensitive personal information like social security numbers, passwords, or full financial account details with AI chatbots.',
          order: 4,
        },
        {
          id: 'q-2-5',
          quiz_id: 'quiz-2',
          question_text: 'What is the best approach when using AI for important decisions?',
          question_type: 'multiple_choice',
          options_json: { options: ['Let the AI decide for you', 'Never use AI for anything important', 'Use AI to help you think through options, then make the decision yourself', 'Only use AI if a professional recommends it'] },
          correct_answer: 'Use AI to help you think through options, then make the decision yourself',
          explanation: 'AI is best used as a thinking partner for important decisions. It can help you organize thoughts, consider pros and cons, and explore options, but the final judgment should always be yours.',
          order: 5,
        },
        {
          id: 'q-2-6',
          quiz_id: 'quiz-2',
          question_text: 'Write a prompt asking an AI to help you draft an email to your boss requesting a day off next Friday for a medical appointment. Make it polite and professional.',
          question_type: 'practical',
          options_json: null,
          correct_answer: 'any_reasonable_prompt',
          explanation: 'A good prompt for this task would include: the purpose (requesting time off), the date (next Friday), the reason (medical appointment), and the desired tone (polite and professional). For example: "Can you help me write a short, professional email to my boss requesting next Friday off for a medical appointment? I want to keep it polite and brief."',
          order: 6,
        },
      ],
    },
  },
  {
    id: 'mod-3',
    title: 'AI for Everyday Life',
    description: 'Practical ways to use AI for writing, research, planning, and understanding AI in the news.',
    order: 3,
    tier: 'beginner',
    is_published: true,
    lessons: [
      {
        id: 'les-3-1',
        module_id: 'mod-3',
        title: 'Writing Emails and Letters',
        video_url: null,
        order: 1,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Writing Emails and Letters

## Your AI writing assistant

One of the most immediately useful things AI can do is help you write. Whether it is a tricky email, a formal letter, or a message you have been putting off, AI can help you get the words right.

## When AI writing help is most valuable

- **Emails you have been avoiding:** That awkward message to a neighbor, a complaint to a company, or a difficult conversation with a colleague
- **Formal correspondence:** Letters to your bank, insurance company, or government offices
- **Messages where tone matters:** Condolence notes, congratulations, apologies, or requests
- **Anything you are overthinking:** Sometimes you just need a starting point

## How to ask for writing help

The key is to give the AI three things:

1. **What** you are writing (email, letter, message)
2. **Who** it is for (your boss, a friend, a company)
3. **What tone** you want (formal, casual, firm, warm)

### Example prompts:

**Complaint email:**
"Help me write a polite but firm email to my internet provider. My service has been down for 3 days and they have not responded to my previous call. I want a refund for the downtime and a clear timeline for the fix."

**Thank you note:**
"I need to write a thank-you card to my friend who brought meals to my family while I was recovering from surgery. I want it to be heartfelt but not too long."

**Professional email:**
"Can you help me write an email to my team announcing that I will be out of office for two weeks? I want to include who to contact while I am away and reassure them that projects are on track."

## Tips for AI-assisted writing

**Always personalize the result.** AI gives you a solid draft, but add your own touches. Change a phrase here, add a personal detail there. It should sound like you.

**Ask for options.** Say "Give me 3 different versions" and pick the one closest to what you want, then refine it.

**Specify length.** "Keep it under 100 words" or "This should be about 3 paragraphs" helps the AI match your expectations.

**Iterate.** "That's good but too formal. Can you make it sound more like a friend talking?" The AI will adjust.

## What AI writing is NOT

AI writing help is not plagiarism or cheating. You are using a tool to express your own thoughts more clearly, the same way you might ask a friend to proofread something or use a thesaurus. The ideas are yours; the AI just helps with the words.`,
      },
      {
        id: 'les-3-2',
        module_id: 'mod-3',
        title: 'Research and Fact-Checking',
        video_url: null,
        order: 2,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Research and Fact-Checking

## AI as your research assistant

Need to understand a complex topic? Comparing options for a big purchase? Trying to make sense of a medical report? AI can help you research and understand information faster than ever.

## How to use AI for research

### Getting explanations

AI is excellent at explaining complex topics in simple terms. Try prompts like:

- "Explain how a reverse mortgage works in simple terms. What are the risks?"
- "I just got a blood test back and my cholesterol is 240. What does that mean and should I be concerned?"
- "What is the difference between a Roth IRA and a traditional IRA? Explain it like I have never invested before."

### Comparing options

- "I am deciding between a gas and electric car. Can you give me a balanced comparison of pros and cons for someone who drives about 30 miles a day?"
- "What are the main differences between Medicare Advantage and Original Medicare?"

### Summarizing long content

If you have a long article or document, you can paste it into the chatbot and ask:
- "Can you summarize the key points of this article?"
- "What are the 3 most important things I should know from this?"

## The critical rule: always verify

This is the most important lesson about using AI for research:

**AI can be wrong. Always verify important information from official sources.**

AI is great for:
- Getting an initial understanding of a topic
- Knowing what questions to ask
- Comparing options at a high level
- Explaining jargon in plain language

AI should NOT be your only source for:
- Medical decisions (talk to your doctor)
- Legal matters (consult a lawyer)
- Financial decisions involving large sums (talk to a financial advisor)
- Breaking news or very recent events

## How to fact-check AI

1. Ask the AI: "How confident are you about this? Are there any caveats?"
2. Search for the key claims on reputable websites
3. For medical info, check sites like Mayo Clinic or NHS
4. For financial info, check official government sites (IRS, SSA)
5. If something sounds surprising, it probably needs verification

## A practical workflow

1. Ask AI to explain or research something
2. Use that explanation to form better questions
3. Verify the most important points with official sources
4. Come back to AI with follow-up questions

This combination of AI speed and human verification gives you the best of both worlds.`,
      },
      {
        id: 'les-3-3',
        module_id: 'mod-3',
        title: 'Planning Trips, Meals, and Projects',
        video_url: null,
        order: 3,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Planning Trips, Meals, and Projects

## AI as your planning partner

Planning takes time and mental energy. AI can do the heavy lifting of organizing, suggesting, and structuring, leaving you to make the final decisions.

## Trip planning

AI is remarkably good at creating travel itineraries. Here is how to get the best results:

**Give it your constraints:**
"Plan a 4-day trip to Rome for two people in October. We enjoy history and food, walk about 3 to 4 miles comfortably per day, and prefer to avoid tourist traps. Budget is moderate, not luxury but not backpacker. We are staying near the Pantheon."

**Ask for specifics:**
- "What restaurants would you recommend near the Colosseum for lunch?"
- "Is it worth buying skip-the-line tickets for the Vatican?"
- "What is the best way to get from the airport to our hotel?"

**Iterate:**
- "Day 2 looks too packed. Can you spread those activities over days 2 and 3?"
- "We don't like modern art. Can you replace that museum with something else?"

## Meal planning

**Weekly meal plan:**
"Create a 5-day dinner plan for two people. We like Mediterranean food, have a budget of about $75 for groceries, and prefer meals that take 30 minutes or less. One of us is vegetarian."

**Using what you have:**
"I have chicken thighs, rice, broccoli, soy sauce, and garlic. What can I make for dinner tonight?"

**Special occasions:**
"I am hosting a dinner party for 6 people. Two are vegetarian, one is gluten-free. Can you suggest a menu where everyone can eat the same main course?"

## Project planning

AI can help you break down any project into manageable steps:

**Home improvement:**
"I want to repaint my living room. I have never done this before. Can you give me a step-by-step plan including what supplies I need and how long each step takes?"

**Event planning:**
"I am organizing a retirement party for a colleague. 30 people, budget of $500, at a local restaurant. Can you help me create a planning checklist with a timeline?"

**Learning a new skill:**
"I want to learn basic photography. Can you create a 4-week learning plan for someone starting from zero? I have a smartphone camera."

## The pattern

Notice the pattern in all of these:
1. Tell the AI what you want to accomplish
2. Give it your constraints (time, budget, preferences, limitations)
3. Ask for a structured plan
4. Refine based on what works for you

AI does not replace your judgment about what you actually want. It just saves you hours of organizing and researching.`,
      },
      {
        id: 'les-3-4',
        module_id: 'mod-3',
        title: 'Understanding AI in the News',
        video_url: null,
        order: 4,
        estimated_minutes: 8,
        is_free: false,
        content_markdown: `# Understanding AI in the News

## Making sense of the headlines

AI is in the news constantly, and the coverage ranges from breathlessly optimistic to deeply alarming. Now that you understand what AI actually is, you are in a much better position to evaluate these stories critically.

## Common types of AI news stories

### "AI will replace all jobs"
**Reality check:** AI will change many jobs, eliminate some, and create others. History shows that major technology shifts (the internet, automation) change the nature of work rather than eliminating it entirely. Some roles will be heavily affected sooner than others. The best response is to understand AI well enough to work alongside it.

### "AI achieved human-level performance at X"
**Reality check:** These headlines usually mean AI matched humans on a specific benchmark or test. This does not mean AI "thinks" like a human or can do everything a human does. It means it scored well on one particular measurement.

### "AI is biased / dangerous / unethical"
**Reality check:** AI systems can reflect biases present in their training data. This is a real concern that researchers and companies are working to address. It is not a reason to avoid AI entirely, but it is a reason to think critically about AI-generated content, especially regarding sensitive topics.

### "New AI model is X times more powerful"
**Reality check:** "More powerful" usually means it performs better on technical benchmarks. For everyday users, the practical difference between models is often less dramatic than headlines suggest. The tools you learned about in Module 2 are already very capable for most tasks.

## How to read AI news critically

**Ask yourself:**
1. Who is making this claim? (A company selling AI products has different motivations than an independent researcher)
2. Is there a specific, verifiable claim, or is it vague prediction?
3. What is the timeframe? ("AI could eventually..." is very different from "AI can now...")
4. Does the article explain limitations, or only benefits/risks?

## Useful sources for balanced AI coverage

- **MIT Technology Review:** Technical but accessible, balanced perspective
- **The Verge:** Good at explaining AI developments for general audiences
- **Ars Technica:** Detailed, technically accurate reporting

## The bottom line

You now have enough understanding to be a critical consumer of AI news. You know what AI actually is (pattern recognition at scale), what it can and cannot do, and how to use it practically. That puts you ahead of most people reading those headlines.

When you see an alarming or exciting AI headline, ask yourself: "Does this match what I know about how AI actually works?" Often, the answer will help you separate signal from noise.`,
      },
    ],
    quiz: {
      id: 'quiz-3',
      module_id: 'mod-3',
      title: 'Module 3 Quiz: AI for Everyday Life',
      passing_score: 80,
      questions: [
        {
          id: 'q-3-1',
          quiz_id: 'quiz-3',
          question_text: 'When using AI to help write an email, what should you always do?',
          question_type: 'multiple_choice',
          options_json: { options: ['Send it exactly as the AI wrote it', 'Personalize it and add your own touches', 'Never use AI for writing', 'Only use it for informal emails'] },
          correct_answer: 'Personalize it and add your own touches',
          explanation: 'AI gives you a solid draft, but you should always personalize the result. Add your own details, adjust the tone, and make sure it sounds like you.',
          order: 1,
        },
        {
          id: 'q-3-2',
          quiz_id: 'quiz-3',
          question_text: 'For which of these should AI NOT be your only source of information?',
          question_type: 'multiple_choice',
          options_json: { options: ['Recipe ideas', 'Medical decisions', 'Travel itineraries', 'Explaining a concept'] },
          correct_answer: 'Medical decisions',
          explanation: 'For medical decisions, always consult with your doctor. AI can help you understand medical concepts, but should never replace professional medical advice.',
          order: 2,
        },
        {
          id: 'q-3-3',
          quiz_id: 'quiz-3',
          question_text: 'What makes a trip planning prompt effective?',
          question_type: 'multiple_choice',
          options_json: { options: ['Keeping it as short as possible', 'Including constraints like budget, duration, and preferences', 'Asking for the cheapest option only', 'Letting the AI decide everything'] },
          correct_answer: 'Including constraints like budget, duration, and preferences',
          explanation: 'The more specific you are about your constraints (budget, time, preferences, limitations), the more useful and personalized the AI response will be.',
          order: 3,
        },
        {
          id: 'q-3-4',
          quiz_id: 'quiz-3',
          question_text: 'When you see a headline saying "AI will replace all jobs," what is the most accurate response?',
          question_type: 'multiple_choice',
          options_json: { options: ['It is probably true and you should be worried', 'AI will change many jobs but history shows technology shifts create new roles too', 'AI cannot affect jobs at all', 'Only tech jobs will be affected'] },
          correct_answer: 'AI will change many jobs but history shows technology shifts create new roles too',
          explanation: 'Major technology shifts historically change the nature of work rather than eliminating it entirely. AI will affect many roles, but the best response is understanding it well enough to adapt.',
          order: 4,
        },
        {
          id: 'q-3-5',
          quiz_id: 'quiz-3',
          question_text: 'What is the recommended workflow when using AI for research?',
          question_type: 'multiple_choice',
          options_json: { options: ['Ask AI and accept the answer', 'Never use AI for research', 'Ask AI, then verify important points with official sources', 'Only use AI if you cannot find the answer on Google'] },
          correct_answer: 'Ask AI, then verify important points with official sources',
          explanation: 'The best workflow is to use AI to get an initial understanding and form better questions, then verify the most important points with official or reputable sources.',
          order: 5,
        },
      ],
    },
  },
  {
    id: 'mod-4',
    title: 'AI for Your Career',
    description: 'Use AI to update your resume, learn new skills, explore business ideas, and understand AI ethics.',
    order: 4,
    tier: 'beginner',
    is_published: true,
    lessons: [
      {
        id: 'les-4-1',
        module_id: 'mod-4',
        title: 'Using AI to Update Your Resume',
        video_url: null,
        order: 1,
        estimated_minutes: 12,
        is_free: false,
        content_markdown: `# Using AI to Update Your Resume

## Your resume, refreshed

If your resume has been sitting untouched for years, AI can help you modernize it quickly. This is not about letting AI write a fake resume; it is about using AI to better articulate what you have actually done.

## What AI can help with

**Rewriting bullet points:** Turn vague descriptions into specific, impactful statements.

*Before:* "Responsible for managing team"
*After (AI-assisted):* "Led a team of 8 people, coordinating project timelines and delivering 95% of milestones on schedule"

**Tailoring for specific jobs:** AI can help you adjust your resume language to match a job description without being dishonest.

**Identifying gaps:** Ask AI to review your resume and suggest what might be missing or unclear.

**Modernizing language:** If your resume uses outdated terminology, AI can suggest current equivalents.

## How to do it

### Step 1: Share your current resume content

Paste your resume text into the chatbot (remove sensitive details like your address and phone number first). Then ask:

"Here is my current resume. Can you suggest improvements to make the bullet points more specific and impactful? Keep everything truthful; just help me articulate my experience better."

### Step 2: Tailor for a specific role

"I am applying for a [job title] role. Here is the job description: [paste it]. Can you suggest how to adjust my resume to highlight the most relevant experience?"

### Step 3: Get feedback

"What is missing from my resume? What questions might an employer have after reading it?"

## Important guidelines

- **Never lie.** AI should help you express truth more effectively, not fabricate experience.
- **Keep your voice.** If the AI makes you sound like someone else, ask it to match your natural tone.
- **Verify everything.** Make sure dates, titles, and achievements are accurate.
- **Remove AI-sounding language.** If a phrase sounds too polished or generic, rewrite it in your own words.

## Want more help with job applications?

If you find this useful and want a more comprehensive tool for job applications, check out **JASS (Job Application Support System)** at maxfarnondigital.com. It provides structured support for the entire application process, from resume optimization to interview preparation.`,
      },
      {
        id: 'les-4-2',
        module_id: 'mod-4',
        title: 'Using AI to Learn New Skills',
        video_url: null,
        order: 2,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Using AI to Learn New Skills

## AI as your personal tutor

One of the most powerful uses of AI is as a learning tool. Unlike a textbook or video course, AI can adapt to your pace, answer your specific questions, and explain things in different ways until something clicks.

## How to use AI for learning

### Create a learning plan

"I want to learn basic spreadsheet skills (Excel or Google Sheets). I am a complete beginner. Can you create a 2-week learning plan with daily 20-minute sessions?"

### Get explanations tailored to you

"Explain how formulas work in spreadsheets. I understand basic math but have never used a spreadsheet before. Use a real-world example like tracking monthly expenses."

### Practice with feedback

"Give me a practice exercise for spreadsheet formulas. Then check my answer when I respond."

### Fill specific knowledge gaps

"I understand the basics of spreadsheets but I don't understand pivot tables. Can you explain what they are and when I would use one, with a simple example?"

## What makes AI different from other learning tools

**It adapts to you.** If an explanation does not make sense, say so. The AI will try a different approach.

**It never gets impatient.** Ask the same question five different ways. Ask "stupid" questions. The AI will not judge you.

**It is available anytime.** Learn at 2 AM or during your lunch break. No scheduling needed.

**It can connect topics.** "How does what I just learned about spreadsheets relate to budgeting?" The AI can make connections across subjects.

## Skills that are great to learn with AI

- Basic computer skills
- Spreadsheets (Excel, Google Sheets)
- Email management
- Social media basics
- Photography
- Writing
- A new language (with limitations)
- Cooking techniques
- Home maintenance basics

## Finding structured courses

If you want a more structured approach to skills assessment and learning recommendations, check out **SASS (Skills Assessment Support System)** at maxfarnondigital.com. It helps you identify skill gaps and find the right courses for your goals.

## The key insight

AI does not replace dedicated courses or human teachers for deep learning. But it is an incredible supplement: a patient, always-available tutor that can fill gaps, explain concepts, and keep you moving forward between formal learning sessions.`,
      },
      {
        id: 'les-4-3',
        module_id: 'mod-4',
        title: 'Using AI to Start a Side Business',
        video_url: null,
        order: 3,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# Using AI to Start a Side Business

## From idea to action

Whether you are thinking about freelancing, selling something online, or offering a service, AI can help you move from "I have an idea" to "I have a plan" much faster than doing it alone.

## How AI can help with business ideas

### Brainstorming

"I have 20 years of experience in accounting and I enjoy teaching. What are some side business ideas that combine these skills? I can commit about 10 hours per week."

### Validating ideas

"I am thinking about starting a bookkeeping service for small local businesses. Can you help me think through: Who would my ideal customer be? What would I charge? What are the main challenges?"

### Creating a simple business plan

"Help me create a one-page business plan for a freelance bookkeeping service. Include: target market, services offered, pricing strategy, and first 3 steps to get started."

### Writing marketing copy

"Write a short description of my bookkeeping service for a local Facebook group. Keep it friendly and professional. My target audience is small business owners who are overwhelmed by their finances."

## What AI cannot do for your business

- It cannot guarantee success
- It cannot replace market research with real people
- It cannot handle legal or tax setup (consult professionals)
- It cannot build relationships with customers for you

## Where AI genuinely saves time

- Drafting emails to potential clients
- Creating social media posts
- Writing service descriptions
- Organizing your thoughts into a plan
- Researching competitors
- Generating ideas you had not considered

## Want structured business support?

If you are serious about starting something, check out **BOSS (Business Owner Support System)** at maxfarnondigital.com. It provides structured guidance for the early stages of building a business, from idea validation to first customers.

## Start small

The best side businesses start with one small step. Use AI to help you take that step today, whether it is writing your first service description, identifying your first potential customer, or creating a simple plan for the next 30 days.`,
      },
      {
        id: 'les-4-4',
        module_id: 'mod-4',
        title: 'AI Ethics and What to Watch Out For',
        video_url: null,
        order: 4,
        estimated_minutes: 10,
        is_free: false,
        content_markdown: `# AI Ethics and What to Watch Out For

## Being a responsible AI user

Now that you know how to use AI, it is important to understand the ethical considerations. This is not about being paranoid; it is about being informed and thoughtful.

## Privacy and data

**What you share matters.** When you type something into an AI chatbot, that text may be used to improve the model (depending on the service and your settings). Be mindful about sharing:
- Other people's personal information
- Confidential work documents
- Sensitive financial or medical details

**Check the privacy settings.** Most AI tools let you opt out of having your conversations used for training. Look for these settings in your account.

## Bias and fairness

AI systems can reflect biases present in their training data. This means:
- AI might give different quality advice depending on how you describe yourself
- AI-generated content might reinforce stereotypes
- AI hiring tools might disadvantage certain groups

**What you can do:** Be aware that AI is not neutral. If something in an AI response feels biased or stereotypical, trust your instinct and push back.

## Misinformation

AI can generate convincing but false information. This is especially concerning because:
- AI-generated text sounds authoritative
- It is getting harder to tell AI-written content from human-written content
- AI can be used to create fake images, videos, and audio

**What you can do:** Maintain healthy skepticism. Verify important claims. Be cautious about content that seems designed to provoke strong emotions.

## Job displacement

AI is changing the job market. Some roles will be automated, others will be augmented, and new ones will be created. The ethical dimension includes:
- Companies have a responsibility to support workers through transitions
- Individuals benefit from understanding AI rather than ignoring it
- Society needs to think about how the benefits of AI are distributed

## Environmental impact

Training large AI models requires significant computing power and energy. While this is improving, it is worth knowing that AI has an environmental footprint.

## Your responsibilities as an AI user

1. **Be honest.** Do not use AI to deceive others (fake reviews, impersonation, academic dishonesty).
2. **Be thoughtful.** Consider how your use of AI affects others.
3. **Be informed.** Stay aware of how AI tools handle your data.
4. **Be critical.** Do not blindly trust AI output, especially for important decisions.
5. **Be kind.** Remember that behind every AI interaction, there are real people affected by how these tools are used and deployed.

## Congratulations

You have completed the beginner course. You now understand what AI is, how to use it effectively, practical applications for everyday life and your career, and the ethical considerations to keep in mind. You are no longer a beginner; you are an informed, capable AI user.`,
      },
    ],
    quiz: {
      id: 'quiz-4',
      module_id: 'mod-4',
      title: 'Final Assessment: AI for Your Career',
      passing_score: 80,
      questions: [
        {
          id: 'q-4-1',
          quiz_id: 'quiz-4',
          question_text: 'When using AI to improve your resume, what is the most important rule?',
          question_type: 'multiple_choice',
          options_json: { options: ['Make it sound as impressive as possible', 'Never lie; use AI to express truth more effectively', 'Copy the AI output exactly', 'Only use AI for the formatting'] },
          correct_answer: 'Never lie; use AI to express truth more effectively',
          explanation: 'AI should help you articulate your real experience more effectively, not fabricate achievements. Honesty is essential in job applications.',
          order: 1,
        },
        {
          id: 'q-4-2',
          quiz_id: 'quiz-4',
          question_text: 'What makes AI particularly good as a learning tool?',
          question_type: 'multiple_choice',
          options_json: { options: ['It replaces the need for any other learning resources', 'It adapts to your pace and can explain things in different ways', 'It gives you certificates', 'It is always 100% accurate'] },
          correct_answer: 'It adapts to your pace and can explain things in different ways',
          explanation: 'AI is a great learning supplement because it adapts to your level, never gets impatient, and can try different explanations until something clicks.',
          order: 2,
        },
        {
          id: 'q-4-3',
          quiz_id: 'quiz-4',
          question_text: 'Which of these is an ethical concern with AI that users should be aware of?',
          question_type: 'multiple_choice',
          options_json: { options: ['AI is too expensive', 'AI can reflect biases from its training data', 'AI is too slow', 'AI requires a computer science degree'] },
          correct_answer: 'AI can reflect biases from its training data',
          explanation: 'AI systems can reflect biases present in the data they were trained on. Being aware of this helps you think critically about AI-generated content.',
          order: 3,
        },
        {
          id: 'q-4-4',
          quiz_id: 'quiz-4',
          question_text: 'What should you NOT share with an AI chatbot when working on your resume?',
          question_type: 'multiple_choice',
          options_json: { options: ['Your job title', 'Your work achievements', 'Your full home address and phone number', 'The job description you are applying for'] },
          correct_answer: 'Your full home address and phone number',
          explanation: 'Remove sensitive personal details like your full address and phone number before pasting resume content into an AI chatbot. Your work experience and job details are fine to share.',
          order: 4,
        },
        {
          id: 'q-4-5',
          quiz_id: 'quiz-4',
          question_text: 'What is the best way to use AI for business planning?',
          question_type: 'multiple_choice',
          options_json: { options: ['Let AI make all business decisions', 'Use AI to brainstorm and organize, then validate with real market research', 'Only use AI for writing marketing copy', 'Avoid AI for business entirely'] },
          correct_answer: 'Use AI to brainstorm and organize, then validate with real market research',
          explanation: 'AI is great for brainstorming, organizing ideas, and drafting plans, but real business decisions should be validated with actual market research and real customer feedback.',
          order: 5,
        },
        {
          id: 'q-4-6',
          quiz_id: 'quiz-4',
          question_text: 'Which of these is a responsible way to use AI?',
          question_type: 'multiple_choice',
          options_json: { options: ['Writing fake online reviews', 'Impersonating someone else', 'Helping you draft a genuine email more clearly', 'Creating misleading content'] },
          correct_answer: 'Helping you draft a genuine email more clearly',
          explanation: 'Using AI to help express your genuine thoughts more clearly is a responsible and ethical use. Using AI to deceive others (fake reviews, impersonation) is not.',
          order: 6,
        },
        {
          id: 'q-4-7',
          quiz_id: 'quiz-4',
          question_text: 'What type of AI exists today?',
          question_type: 'multiple_choice',
          options_json: { options: ['General AI that thinks like a human', 'Narrow AI that excels at specific tasks', 'Sentient AI with consciousness', 'AI that can do everything'] },
          correct_answer: 'Narrow AI that excels at specific tasks',
          explanation: 'Today we have narrow AI, which is excellent at specific tasks but cannot think generally like a human. General AI does not exist yet.',
          order: 7,
        },
        {
          id: 'q-4-8',
          quiz_id: 'quiz-4',
          question_text: 'What is the golden rule of writing good AI prompts?',
          question_type: 'multiple_choice',
          options_json: { options: ['Keep it as short as possible', 'Use technical jargon', 'Give the AI the same context you would give a helpful human', 'Always start with "please"'] },
          correct_answer: 'Give the AI the same context you would give a helpful human',
          explanation: 'If you would need to give a human more context to help you effectively, the AI needs that context too. Be specific about what you want, your situation, and your constraints.',
          order: 8,
        },
        {
          id: 'q-4-9',
          quiz_id: 'quiz-4',
          question_text: 'When AI gives you information about a health concern, you should:',
          question_type: 'multiple_choice',
          options_json: { options: ['Follow it exactly', 'Ignore it completely', 'Use it as a starting point and verify with your doctor', 'Share it on social media'] },
          correct_answer: 'Use it as a starting point and verify with your doctor',
          explanation: 'AI can help you understand health concepts, but medical decisions should always be made in consultation with qualified healthcare professionals.',
          order: 9,
        },
        {
          id: 'q-4-10',
          quiz_id: 'quiz-4',
          question_text: 'After completing this course, which statement best describes your relationship with AI?',
          question_type: 'multiple_choice',
          options_json: { options: ['AI is too dangerous to use', 'AI is a capable tool with limitations that I can use thoughtfully', 'AI can replace all human expertise', 'AI is just a fad that will go away'] },
          correct_answer: 'AI is a capable tool with limitations that I can use thoughtfully',
          explanation: 'The ideal relationship with AI is one of informed, thoughtful use. You understand its capabilities, recognize its limitations, and use it as a tool to enhance your own abilities.',
          order: 10,
        },
      ],
    },
  },
  // Intermediate modules (scaffolded, not built)
  {
    id: 'mod-5',
    title: 'Prompt Engineering 101',
    description: 'Master the art of writing prompts that get exactly the results you want from AI tools.',
    order: 5,
    tier: 'intermediate',
    is_published: true,
    lessons: [],
    quiz: null,
  },
  {
    id: 'mod-6',
    title: 'AI Tools Deep Dive',
    description: 'Explore AI tools for image generation, voice synthesis, video creation, and more.',
    order: 6,
    tier: 'intermediate',
    is_published: true,
    lessons: [],
    quiz: null,
  },
  {
    id: 'mod-7',
    title: 'Building with AI',
    description: 'Learn to use no-code tools and automations powered by AI to build useful things.',
    order: 7,
    tier: 'intermediate',
    is_published: true,
    lessons: [],
    quiz: null,
  },
  {
    id: 'mod-8',
    title: 'AI for Small Business',
    description: 'Apply AI strategically to grow a small business, from marketing to operations.',
    order: 8,
    tier: 'intermediate',
    is_published: true,
    lessons: [],
    quiz: null,
  },
]

export function getModule(moduleOrder: number): CurriculumModule | undefined {
  return curriculum.find(m => m.order === moduleOrder)
}

export function getLesson(moduleOrder: number, lessonOrder: number): CurriculumLesson | undefined {
  const module = getModule(moduleOrder)
  if (!module) return undefined
  return module.lessons.find(l => l.order === lessonOrder)
}

export function getQuiz(moduleOrder: number): CurriculumQuiz | undefined {
  const module = getModule(moduleOrder)
  return module?.quiz ?? undefined
}

export function getAllModules(): CurriculumModule[] {
  return curriculum
}

export function getBeginnerModules(): CurriculumModule[] {
  return curriculum.filter(m => m.tier === 'beginner')
}

export function getIntermediateModules(): CurriculumModule[] {
  return curriculum.filter(m => m.tier === 'intermediate')
}
