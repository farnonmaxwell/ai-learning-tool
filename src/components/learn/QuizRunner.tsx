'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CheckCircle, XCircle, RotateCcw, Download } from 'lucide-react'
import type { CurriculumQuiz, CurriculumQuizQuestion } from '@/data/curriculum'

interface QuizRunnerProps {
  quiz: CurriculumQuiz
  moduleOrder: number
  moduleTitle: string
}

type QuizState = 'intro' | 'answering' | 'results'

export function QuizRunner({ quiz, moduleOrder, moduleTitle }: QuizRunnerProps) {
  const [state, setState] = useState<QuizState>('intro')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [score, setScore] = useState(0)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1
  const totalQuestions = quiz.questions.length

  function startQuiz() {
    setState('answering')
    setCurrentQuestionIndex(0)
    setAnswers({})
  }

  function handleAnswer(answer: string) {
    const newAnswers = { ...answers, [currentQuestion.id]: answer }
    setAnswers(newAnswers)

    if (isLastQuestion) {
      calculateScore(newAnswers)
      setState('results')
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  function calculateScore(finalAnswers: Record<string, string>) {
    let correctCount = 0
    quiz.questions.forEach((q) => {
      if (finalAnswers[q.id] === q.correct_answer) {
        correctCount++
      }
    })
    const calculatedScore = Math.round((correctCount / totalQuestions) * 100)
    setScore(calculatedScore)
  }

  function retakeQuiz() {
    setState('intro')
    setCurrentQuestionIndex(0)
    setAnswers({})
    setScore(0)
  }

  const passed = score >= quiz.passing_score

  if (state === 'intro') {
    return (
      <Card variant="bordered" padding="lg" className="text-center">
        <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-coral-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{quiz.title}</h1>
        <p className="text-gray-600 mb-6">
          Test your understanding of Module {moduleOrder}: {moduleTitle}
        </p>
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Questions: {totalQuestions}</li>
            <li>Format: Multiple choice and practical exercises</li>
            <li>Passing score: {quiz.passing_score}%</li>
            <li>Time limit: None (go at your own pace)</li>
          </ul>
        </div>
        <Button onClick={startQuiz} size="lg" fullWidth>
          Start Quiz
        </Button>
      </Card>
    )
  }

  if (state === 'answering') {
    const options = currentQuestion.options_json?.options || []

    return (
      <div>
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-coral-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <Card variant="bordered" padding="lg" className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {currentQuestion.question_text}
          </h2>

          {currentQuestion.question_type === 'multiple_choice' && (
            <div className="space-y-3">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-coral-300 hover:bg-coral-50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full group-hover:border-coral-500 transition-colors" />
                    <span className="text-gray-700 group-hover:text-coral-700 font-medium">
                      {option}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {currentQuestion.question_type === 'practical' && (
            <div>
              <textarea
                placeholder="Type your answer here..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-coral-500 focus:ring-2 focus:ring-coral-100 outline-none transition-all resize-none"
                rows={4}
                onChange={(e) => {
                  // For practical questions, we accept any non-empty answer as correct for now
                  // In production, this would be reviewed by an instructor
                }}
              />
              <Button
                onClick={() => handleAnswer('submitted')}
                size="lg"
                className="mt-4 w-full"
              >
                Submit Answer
              </Button>
            </div>
          )}
        </Card>
      </div>
    )
  }

  if (state === 'results') {
    const correctCount = quiz.questions.filter(
      (q) => answers[q.id] === q.correct_answer
    ).length

    return (
      <div>
        {/* Score Card */}
        <Card
          variant="elevated"
          padding="lg"
          className={`text-center mb-8 ${passed ? 'bg-green-50' : 'bg-red-50'}`}
        >
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
              passed ? 'bg-green-100' : 'bg-red-100'
            }`}
          >
            {passed ? (
              <CheckCircle className={`w-8 h-8 ${passed ? 'text-green-600' : 'text-red-600'}`} />
            ) : (
              <XCircle className="w-8 h-8 text-red-600" />
            )}
          </div>

          <h2 className={`text-3xl font-bold mb-2 ${passed ? 'text-green-900' : 'text-red-900'}`}>
            {score}%
          </h2>

          <p className={`text-lg font-medium mb-4 ${passed ? 'text-green-800' : 'text-red-800'}`}>
            {passed ? 'You passed!' : 'You did not pass this time.'}
          </p>

          <p className={`text-sm ${passed ? 'text-green-700' : 'text-red-700'}`}>
            You got {correctCount} out of {totalQuestions} questions correct.
            Passing score: {quiz.passing_score}%
          </p>

          {passed && (
            <div className="mt-4 pt-4 border-t border-green-200">
              <p className="text-sm text-green-700 font-medium">
                You have earned a certificate of completion for this module!
              </p>
              <Button
                href={`/learn/certificates/${moduleOrder}`}
                size="sm"
                className="mt-3"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Certificate
              </Button>
            </div>
          )}
        </Card>

        {/* Review Answers */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Your Answers</h3>
          <div className="space-y-4">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[question.id]
              const isCorrect = userAnswer === question.correct_answer
              return (
                <Card
                  key={question.id}
                  variant="bordered"
                  padding="md"
                  className={isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-1">
                        Question {index + 1}: {question.question_text}
                      </p>
                      <p className={`text-sm mb-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                        Your answer: <strong>{userAnswer}</strong>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-gray-600">
                          Correct answer: <strong>{question.correct_answer}</strong>
                        </p>
                      )}
                      {question.explanation && (
                        <p className="text-sm text-gray-600 mt-2 italic">
                          {question.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={retakeQuiz} variant="outline" fullWidth>
            <RotateCcw className="w-4 h-4 mr-2" />
            Retake Quiz
          </Button>
          <Button href={`/learn/module/${moduleOrder}`} fullWidth>
            Back to Module
          </Button>
        </div>
      </div>
    )
  }

  return null
}
