'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Flame,
  Star,
  Target,
  BookOpen,
  ChevronRight,
  Headphones,
  Newspaper,
  PenTool,
  Lock,
} from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export default function DashboardPage() {
  const { user, weeklyGoalProgress, setCurrentPage } = useAppStore()

  const firstName = user?.name?.split(' ')[0] || 'Learner'
  const level = user?.level || 'A1'
  const streak = user?.streak || 0
  const xp = user?.xp || 0

  const recommendedLessons = [
    { title: 'Greetings & Introductions', category: 'Vocabulary', xp: 15, progress: 60, icon: PenTool },
    { title: 'Present Tense Basics', category: 'Grammar', xp: 20, progress: 30, icon: BookOpen },
    { title: 'At the Airport', category: 'Listening', xp: 25, progress: 0, icon: Headphones },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Welcome */}
      <motion.div {...fadeInUp} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
          Hello, {firstName}! 👋
        </h1>
        <p className="text-muted-foreground mt-1">Ready to continue your learning journey?</p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        initial="initial"
        animate="animate"
        variants={{
          animate: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {[
          { label: 'Current Level', value: level, icon: Target, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Daily Streak', value: `${streak} Days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'XP Earned', value: xp.toString(), icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
          { label: 'Weekly Goal', value: `${weeklyGoalProgress}%`, icon: Target, color: 'text-primary', bg: 'bg-primary/10' },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeInUp} transition={{ duration: 0.3 }}>
            <Card className="border-border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Weekly Goal Progress */}
      <motion.div {...fadeInUp} transition={{ duration: 0.4, delay: 0.3 }}>
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-foreground">Weekly Goal</h3>
                <p className="text-sm text-muted-foreground">{weeklyGoalProgress}% completed</p>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {7 - Math.ceil((weeklyGoalProgress / 100) * 7)} days left
              </Badge>
            </div>
            <Progress value={weeklyGoalProgress} className="h-3" />
          </CardContent>
        </Card>
      </motion.div>

      {/* Continue Learning */}
      <motion.div {...fadeInUp} transition={{ duration: 0.4, delay: 0.4 }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Continue Learning</h2>
        </div>
        <Card
          className="border-border cursor-pointer hover:shadow-md transition-all group"
          onClick={() => {
            setCurrentPage('lesson-detail')
          }}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-2xl">📚</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground">Greetings & Introductions</h3>
                <p className="text-sm text-muted-foreground">Vocabulary · Lesson 3 of 8</p>
                <Progress value={60} className="h-2 mt-2" />
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommended */}
      <motion.div {...fadeInUp} transition={{ duration: 0.4, delay: 0.5 }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Recommended for You</h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary"
            onClick={() => setCurrentPage('lessons')}
          >
            See All <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedLessons.map((lesson, i) => (
            <Card
              key={i}
              className="border-border cursor-pointer hover:shadow-md transition-all group"
              onClick={() => setCurrentPage('lesson-detail')}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
                    <lesson.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground truncate">{lesson.title}</h4>
                    <p className="text-xs text-muted-foreground">{lesson.category}</p>
                  </div>
                </div>
                {lesson.progress > 0 ? (
                  <Progress value={lesson.progress} className="h-1.5 mb-2" />
                ) : (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                    <Lock className="w-3 h-3" /> Not started
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs bg-yellow-50 text-yellow-600">
                    <Star className="w-3 h-3 mr-1" /> {lesson.xp} XP
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div {...fadeInUp} transition={{ duration: 0.4, delay: 0.6 }}>
        <h2 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'AI Tutor', icon: '🤖', page: 'ai-tutor' as const },
            { label: 'Lessons', icon: '📖', page: 'lessons' as const },
            { label: 'Community', icon: '👥', page: 'community' as const },
            { label: 'Reading', icon: '📰', page: 'lessons' as const },
          ].map((action, i) => (
            <Card
              key={i}
              className="border-border cursor-pointer hover:shadow-md transition-all text-center"
              onClick={() => setCurrentPage(action.page)}
            >
              <CardContent className="p-4">
                <span className="text-2xl">{action.icon}</span>
                <p className="text-sm font-medium text-foreground mt-2">{action.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
