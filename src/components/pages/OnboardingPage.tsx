'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, ArrowRight, SkipForward } from 'lucide-react'

const nativeLanguages = [
  { code: 'Haitian Creole', flag: '🇭🇹', label: 'Haitian Creole' },
  { code: 'French', flag: '🇫🇷', label: 'French' },
  { code: 'English', flag: '🇺🇸', label: 'English' },
  { code: 'Spanish', flag: '🇪🇸', label: 'Spanish' },
]

const targetLanguages = [
  { code: 'English', flag: '🇺🇸', label: 'English' },
  { code: 'Spanish', flag: '🇪🇸', label: 'Spanish' },
  { code: 'French', flag: '🇫🇷', label: 'French' },
]

const goals = [
  { code: 'School', emoji: '🏫', label: 'School' },
  { code: 'Travel', emoji: '✈️', label: 'Travel' },
  { code: 'Work', emoji: '💼', label: 'Work' },
  { code: 'Immigration', emoji: '🏠', label: 'Immigration' },
  { code: 'Conversation', emoji: '💬', label: 'Conversation' },
]

const placementQuestions = [
  {
    question: 'What does "Hello" mean?',
    options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
    correct: 1,
  },
  {
    question: 'Choose the correct sentence:',
    options: ['She go to school', 'She goes to school', 'She going to school', 'She gone to school'],
    correct: 1,
  },
  {
    question: 'What is the past tense of "eat"?',
    options: ['Eated', 'Eating', 'Ate', 'Eats'],
    correct: 2,
  },
  {
    question: '"I have been studying English ___ two years."',
    options: ['since', 'for', 'from', 'during'],
    correct: 1,
  },
  {
    question: 'What does "accomplish" mean?',
    options: ['To fail', 'To achieve', 'To start', 'To forget'],
    correct: 1,
  },
]

export default function OnboardingPage() {
  const {
    onboardingStep,
    setOnboardingStep,
    selectedNativeLanguage,
    setSelectedNativeLanguage,
    selectedTargetLanguage,
    setSelectedTargetLanguage,
    selectedGoal,
    setSelectedGoal,
    setCurrentPage,
    user,
  } = useAppStore()

  const [placementAnswers, setPlacementAnswers] = useState<Record<number, number>>({})
  const [showPlacementTest, setShowPlacementTest] = useState(false)

  const progress = (onboardingStep / 4) * 100

  const canContinue = () => {
    switch (onboardingStep) {
      case 1: return !!selectedNativeLanguage
      case 2: return !!selectedTargetLanguage
      case 3: return !!selectedGoal
      case 4: return true
      default: return false
    }
  }

  const saveOnboardingData = () => {
    if (user) {
      useAppStore.setState({
        user: {
          ...user,
          nativeLanguage: selectedNativeLanguage || user.nativeLanguage,
          targetLanguage: selectedTargetLanguage || user.targetLanguage,
          goal: selectedGoal || user.goal,
        },
      })
    }
  }

  const handleContinue = () => {
    if (onboardingStep < 4) {
      setOnboardingStep(onboardingStep + 1)
    } else {
      saveOnboardingData()
      setCurrentPage('dashboard')
    }
  }

  const handleBack = () => {
    if (onboardingStep > 1) {
      setOnboardingStep(onboardingStep - 1)
    } else {
      setCurrentPage('register')
    }
  }

  const handleSkip = () => {
    saveOnboardingData()
    setCurrentPage('dashboard')
  }

  const getPlacementLevel = () => {
    const correct = Object.entries(placementAnswers).filter(
      ([qIdx, aIdx]) => placementQuestions[Number(qIdx)].correct === aIdx
    ).length
    if (correct >= 4) return 'B1'
    if (correct >= 2) return 'A2'
    return 'A1'
  }

  const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Progress Bar */}
      <div className="sticky top-0 z-10 bg-white border-b border-border px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <button onClick={handleBack} className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Go back">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <span className="text-sm font-medium text-muted-foreground">Step {onboardingStep} of 4</span>
            <button onClick={handleSkip} className="text-sm text-primary hover:underline flex items-center gap-1">
              Skip <SkipForward className="w-4 h-4" />
            </button>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={onboardingStep}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {/* Step 1 - Native Language */}
              {onboardingStep === 1 && (
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    What&apos;s your native language?
                  </h2>
                  <p className="text-muted-foreground mb-8">This helps us personalize your learning experience</p>
                  <div className="grid grid-cols-2 gap-4">
                    {nativeLanguages.map((lang) => (
                      <Card
                        key={lang.code}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedNativeLanguage === lang.code
                            ? 'border-primary border-2 shadow-md shadow-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedNativeLanguage(lang.code)}
                      >
                        <CardContent className="flex flex-col items-center py-6">
                          <span className="text-4xl mb-2">{lang.flag}</span>
                          <span className="font-medium text-foreground">{lang.label}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 - Target Language */}
              {onboardingStep === 2 && (
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    What language do you want to learn?
                  </h2>
                  <p className="text-muted-foreground mb-8">Choose your target language</p>
                  <div className="grid grid-cols-3 gap-4">
                    {targetLanguages.map((lang) => (
                      <Card
                        key={lang.code}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedTargetLanguage === lang.code
                            ? 'border-primary border-2 shadow-md shadow-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedTargetLanguage(lang.code)}
                      >
                        <CardContent className="flex flex-col items-center py-6">
                          <span className="text-4xl mb-2">{lang.flag}</span>
                          <span className="font-medium text-foreground">{lang.label}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 - Goal */}
              {onboardingStep === 3 && (
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    What&apos;s your main goal?
                  </h2>
                  <p className="text-muted-foreground mb-8">We&apos;ll tailor your lessons to match</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {goals.map((goal) => (
                      <Card
                        key={goal.code}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedGoal === goal.code
                            ? 'border-primary border-2 shadow-md shadow-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedGoal(goal.code)}
                      >
                        <CardContent className="flex flex-col items-center py-6">
                          <span className="text-3xl mb-2">{goal.emoji}</span>
                          <span className="font-medium text-foreground text-sm">{goal.label}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 - Placement Test */}
              {onboardingStep === 4 && (
                <div className="text-center">
                  {!showPlacementTest ? (
                    <>
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">📝</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                        Ready for a placement test?
                      </h2>
                      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        Take a quick test to find your current level, or skip to start from the beginning
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                          className="rounded-full px-8 py-5"
                          onClick={() => setShowPlacementTest(true)}
                        >
                          Take Placement Test
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-full px-8 py-5"
                          onClick={handleSkip}
                        >
                          Skip & Start Learning
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="text-left max-w-lg mx-auto">
                      <h3 className="text-xl font-bold text-foreground mb-6 text-center">Placement Test</h3>
                      <div className="space-y-6">
                        {placementQuestions.map((q, qIdx) => (
                          <div key={qIdx} className="space-y-3">
                            <p className="font-medium text-foreground">{qIdx + 1}. {q.question}</p>
                            <div className="grid grid-cols-1 gap-2">
                              {q.options.map((opt, oIdx) => (
                                <button
                                  key={oIdx}
                                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                                    placementAnswers[qIdx] === oIdx
                                      ? 'border-primary bg-primary/5 text-primary font-medium'
                                      : 'border-border hover:border-primary/50 text-foreground'
                                  }`}
                                  onClick={() =>
                                    setPlacementAnswers({ ...placementAnswers, [qIdx]: oIdx })
                                  }
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-8 text-center">
                        <Button
                          className="rounded-full px-8 py-5"
                          onClick={() => {
                            const level = getPlacementLevel()
                            if (user) {
                              useAppStore.setState({
                                user: { ...user, level, nativeLanguage: selectedNativeLanguage, targetLanguage: selectedTargetLanguage, goal: selectedGoal },
                              })
                            }
                            setCurrentPage('dashboard')
                          }}
                          disabled={Object.keys(placementAnswers).length === 0}
                        >
                          Submit & Continue
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {!showPlacementTest && onboardingStep < 4 && (
            <div className="flex justify-between mt-8">
              <Button variant="ghost" onClick={handleBack} className="rounded-full">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button
                onClick={handleContinue}
                disabled={!canContinue()}
                className="rounded-full px-8"
              >
                Continue <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
