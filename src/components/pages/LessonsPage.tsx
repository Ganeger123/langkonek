'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Star, Lock, Volume2, BookOpen, PenTool, Headphones, Newspaper } from 'lucide-react'

const categories = {
  vocabulary: {
    icon: PenTool,
    label: 'Vocabulary',
    lessons: [
      { id: 'v1', title: 'Family & Relationships', subcategory: 'Family', xp: 15, progress: 80, premium: false },
      { id: 'v2', title: 'Food & Drinks', subcategory: 'Food', xp: 15, progress: 60, premium: false },
      { id: 'v3', title: 'School & Education', subcategory: 'School', xp: 20, progress: 40, premium: false },
      { id: 'v4', title: 'Technology & Internet', subcategory: 'Technology', xp: 20, progress: 20, premium: false },
      { id: 'v5', title: 'Travel & Transportation', subcategory: 'Travel', xp: 25, progress: 0, premium: true },
      { id: 'v6', title: 'Health & Body', subcategory: 'Health', xp: 20, progress: 0, premium: true },
    ],
  },
  grammar: {
    icon: BookOpen,
    label: 'Grammar',
    lessons: [
      { id: 'g1', title: 'Present Simple Tense', subcategory: 'Present Tense', xp: 20, progress: 70, premium: false },
      { id: 'g2', title: 'Present Continuous', subcategory: 'Present Tense', xp: 20, progress: 50, premium: false },
      { id: 'g3', title: 'Past Simple Tense', subcategory: 'Past Tense', xp: 25, progress: 30, premium: false },
      { id: 'g4', title: 'Past Continuous', subcategory: 'Past Tense', xp: 25, progress: 0, premium: true },
      { id: 'g5', title: 'Future with Will', subcategory: 'Future Tense', xp: 25, progress: 0, premium: true },
      { id: 'g6', title: 'Future with Going to', subcategory: 'Future Tense', xp: 25, progress: 0, premium: true },
    ],
  },
  listening: {
    icon: Headphones,
    label: 'Listening',
    lessons: [
      { id: 'l1', title: 'At the Restaurant', subcategory: 'Short Dialogues', xp: 20, progress: 50, premium: false },
      { id: 'l2', title: 'Asking for Directions', subcategory: 'Short Dialogues', xp: 20, progress: 20, premium: false },
      { id: 'l3', title: 'Job Interview', subcategory: 'Short Dialogues', xp: 25, progress: 0, premium: true },
      { id: 'l4', title: 'A Day in Port-au-Prince', subcategory: 'Stories', xp: 30, progress: 0, premium: true },
      { id: 'l5', title: 'The Lost Traveler', subcategory: 'Stories', xp: 30, progress: 0, premium: true },
    ],
  },
  reading: {
    icon: Newspaper,
    label: 'Reading',
    lessons: [
      { id: 'r1', title: 'Haitian Culture', subcategory: 'Articles', xp: 20, progress: 60, premium: false },
      { id: 'r2', title: 'Climate Change', subcategory: 'Articles', xp: 25, progress: 10, premium: false },
      { id: 'r3', title: 'Local News Report', subcategory: 'News', xp: 25, progress: 0, premium: true },
      { id: 'r4', title: 'Technology Today', subcategory: 'News', xp: 25, progress: 0, premium: true },
    ],
  },
}

export default function LessonsPage() {
  const { setCurrentPage, setSelectedLesson } = useAppStore()
  const [activeTab, setActiveTab] = useState('vocabulary')

  const handleLessonClick = (lessonId: string) => {
    setSelectedLesson(lessonId)
    setCurrentPage('lesson-detail')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Lessons</h1>
        <p className="text-muted-foreground mt-1">Choose a category and start learning</p>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 h-auto p-1">
          {Object.entries(categories).map(([key, cat]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="flex items-center gap-1.5 py-2.5 text-xs sm:text-sm"
            >
              <cat.icon className="w-4 h-4 hidden sm:block" />
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(categories).map(([key, cat]) => (
          <TabsContent key={key} value={key} className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cat.lessons.map((lesson, i) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Card
                    className={`border-border cursor-pointer hover:shadow-md transition-all group ${
                      lesson.premium ? 'opacity-80' : ''
                    }`}
                    onClick={() => handleLessonClick(lesson.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-sm text-foreground truncate">
                              {lesson.title}
                            </h4>
                            {lesson.premium && (
                              <Lock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{lesson.subcategory}</p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-yellow-50 text-yellow-600 shrink-0 ml-2"
                        >
                          <Star className="w-3 h-3 mr-1" /> {lesson.xp} XP
                        </Badge>
                      </div>

                      {lesson.progress > 0 ? (
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progress</span>
                            <span>{lesson.progress}%</span>
                          </div>
                          <Progress value={lesson.progress} className="h-1.5" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          {lesson.premium ? (
                            <>
                              <Lock className="w-3 h-3" /> Premium
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3" /> Not started
                            </>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
