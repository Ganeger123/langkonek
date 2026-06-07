'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Volume2,
  ChevronRight,
  Check,
  X,
  Star,
  Sparkles,
} from 'lucide-react'

interface WordItem {
  word: string
  translation: string
  pronunciation: string
  example: string
  exampleTranslation: string
}

const lessonWords: WordItem[] = [
  { word: 'Computer', translation: 'Òdinatè', pronunciation: 'kəm-PYOO-tər', example: 'I use the computer every day.', exampleTranslation: 'Mwen itilize òdinatè a chak jou.' },
  { word: 'Phone', translation: 'Telefòn', pronunciation: 'fohn', example: 'Can I use your phone?', exampleTranslation: 'Èske mwen ka itilize telefòn ou a?' },
  { word: 'Book', translation: 'Liv', pronunciation: 'bʊk', example: 'She is reading a book.', exampleTranslation: 'Li ap li yon liv.' },
  { word: 'School', translation: 'Lekòl', pronunciation: 'skool', example: 'The children walk to school.', exampleTranslation: 'Timoun yo mache ale lekòl.' },
  { word: 'Water', translation: 'Dlo', pronunciation: 'WAW-tər', example: 'Please give me some water.', exampleTranslation: 'Souple bay mwen dlo.' },
]

const quizQuestions = [
  {
    question: 'What does "Òdinatè" mean in English?',
    options: ['Phone', 'Computer', 'Book', 'School'],
    correct: 1,
  },
  {
    question: 'How do you say "Water" in Haitian Creole?',
    options: ['Liv', 'Dlo', 'Lekòl', 'Telefòn'],
    correct: 1,
  },
  {
    question: 'What does "Liv" mean?',
    options: ['Water', 'Computer', 'Book', 'Phone'],
    correct: 2,
  },
  {
    question: 'How do you say "School" in Haitian Creole?',
    options: ['Lekòl', 'Òdinatè', 'Dlo', 'Telefòn'],
    correct: 0,
  },
  {
    question: 'What does "Telefòn" mean in English?',
    options: ['Computer', 'Book', 'Water', 'Phone'],
    correct: 3,
  },
]

export default function LessonDetailPage() {
  const { setCurrentPage } = useAppStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'complete'>('learn')
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)

  const totalSteps = lessonWords.length
  const progress = phase === 'learn' ? ((currentStep + 1) / totalSteps) * 70 : 70 + ((quizIndex + 1) / quizQuestions.length) * 30

  const handleNextWord = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setPhase('quiz')
      setQuizIndex(0)
    }
  }

  const handlePrevWord = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleAnswer = (idx: number) => {
    if (showFeedback) return
    setSelectedAnswer(idx)
    setShowFeedback(true)
    if (idx === quizQuestions[quizIndex].correct) {
      setCorrectCount(correctCount + 1)
    }
    setTimeout(() => {
      if (quizIndex < quizQuestions.length - 1) {
        setQuizIndex(quizIndex + 1)
        setSelectedAnswer(null)
        setShowFeedback(false)
      } else {
        setPhase('complete')
      }
    }, 1200)
  }

  const word = lessonWords[currentStep]
  const quiz = quizQuestions[quizIndex]

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCurrentPage('lessons')}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Go back to lessons"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="font-semibold text-foreground">Greetings & Introductions</h1>
          <p className="text-xs text-muted-foreground">
            {phase === 'learn'
              ? `Word ${currentStep + 1} of ${totalSteps}`
              : phase === 'quiz'
              ? `Quiz ${quizIndex + 1} of ${quizQuestions.length}`
              : 'Complete!'}
          </p>
        </div>
        <Badge variant="secondary" className="bg-yellow-50 text-yellow-600">
          <Star className="w-3 h-3 mr-1" /> 15 XP
        </Badge>
      </div>

      {/* Progress Bar */}
      <Progress value={progress} className="h-2" />

      <AnimatePresence mode="wait">
        {/* Learn Phase */}
        {phase === 'learn' && (
          <motion.div
            key={`learn-${currentStep}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {/* Word Card */}
            <Card className="border-border shadow-md">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔤</span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-2">{word.word}</h2>
                <p className="text-lg text-primary font-medium mb-1">{word.translation}</p>
                <p className="text-sm text-muted-foreground mb-4">[{word.pronunciation}]</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full mb-4"
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      const utterance = new SpeechSynthesisUtterance(word.word)
                      utterance.lang = 'en-US'
                      speechSynthesis.speak(utterance)
                    }
                  }}
                >
                  <Volume2 className="w-4 h-4 mr-1" /> Listen
                </Button>
                <div className="bg-muted rounded-xl p-4 text-left mt-2">
                  <p className="text-sm text-foreground font-medium mb-1">Example:</p>
                  <p className="text-sm text-foreground">{word.example}</p>
                  <p className="text-sm text-muted-foreground mt-1">{word.exampleTranslation}</p>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevWord}
                disabled={currentStep === 0}
                className="rounded-full"
              >
                <ArrowLeft className="w-4 h-4 mr-1" /> Previous
              </Button>
              <Button onClick={handleNextWord} className="rounded-full px-6">
                {currentStep < totalSteps - 1 ? 'Next' : 'Start Quiz'}{' '}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Quiz Phase */}
        {phase === 'quiz' && (
          <motion.div
            key={`quiz-${quizIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <Card className="border-border shadow-md">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl">🧠</span>
                  </div>
                  <h3 className="font-semibold text-foreground">Quiz Time!</h3>
                </div>
                <p className="text-lg font-medium text-foreground mb-6">{quiz.question}</p>
                <div className="grid grid-cols-1 gap-3">
                  {quiz.options.map((opt, idx) => {
                    let className =
                      'w-full text-left px-5 py-4 rounded-xl border transition-all text-foreground font-medium '
                    if (showFeedback) {
                      if (idx === quiz.correct) {
                        className += 'border-green-500 bg-green-50 text-green-700'
                      } else if (idx === selectedAnswer && idx !== quiz.correct) {
                        className += 'border-red-500 bg-red-50 text-red-700'
                      } else {
                        className += 'border-border opacity-50'
                      }
                    } else {
                      className += 'border-border hover:border-primary/50 hover:bg-primary/5'
                    }
                    return (
                      <button
                        key={idx}
                        className={className}
                        onClick={() => handleAnswer(idx)}
                        disabled={showFeedback}
                      >
                        <div className="flex items-center justify-between">
                          <span>{opt}</span>
                          {showFeedback && idx === quiz.correct && (
                            <Check className="w-5 h-5 text-green-600" />
                          )}
                          {showFeedback && idx === selectedAnswer && idx !== quiz.correct && (
                            <X className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Complete Phase */}
        {phase === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            <Card className="border-border shadow-md">
              <CardContent className="p-6 sm:p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Sparkles className="w-10 h-10 text-yellow-500" />
                </motion.div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Lesson Complete!</h2>
                <p className="text-muted-foreground mb-4">
                  You got {correctCount} out of {quizQuestions.length} correct!
                </p>
                <Badge className="bg-yellow-50 text-yellow-600 text-lg px-4 py-2 mb-6">
                  <Star className="w-5 h-5 mr-1" /> +15 XP Earned
                </Badge>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={() => setCurrentPage('lessons')} className="rounded-full px-8">
                    Back to Lessons
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage('dashboard')}
                    className="rounded-full px-8"
                  >
                    Go to Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
