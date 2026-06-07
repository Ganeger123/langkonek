'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Crown,
  Settings,
  LogOut,
  Star,
  Flame,
  BookOpen,
  Clock,
  Edit,
  ChevronRight,
  Target,
} from 'lucide-react'

export default function ProfilePage() {
  const { user, logout, setCurrentPage, lessonsCompleted, totalTimeStudied } = useAppStore()

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  const nativeFlags: Record<string, string> = {
    'Haitian Creole': '🇭🇹',
    'French': '🇫🇷',
    'English': '🇺🇸',
    'Spanish': '🇪🇸',
  }

  const goalIcons: Record<string, string> = {
    'School': '🏫',
    'Travel': '✈️',
    'Work': '💼',
    'Immigration': '🏠',
    'Conversation': '💬',
  }

  const stats = [
    { label: 'Total XP', value: user?.xp || 0, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { label: 'Lessons Done', value: lessonsCompleted, icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Current Streak', value: `${user?.streak || 0} Days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Time Studied', value: totalTimeStudied, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-foreground">{user?.name || 'User'}</h1>
                <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-primary/10 text-primary">
                    <Target className="w-3 h-3 mr-1" /> Level {user?.level || 'A1'}
                  </Badge>
                </div>
              </div>
              <Button variant="outline" size="icon" className="rounded-full shrink-0">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Languages & Goal */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-foreground">Languages & Goal</h3>
            <Separator />
            <div className="flex flex-wrap gap-3">
              {user?.nativeLanguage && (
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-xl">
                  <span className="text-lg">{nativeFlags[user.nativeLanguage] || '🌍'}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">Native</p>
                    <p className="text-sm font-medium text-foreground">{user.nativeLanguage}</p>
                  </div>
                </div>
              )}
              {user?.targetLanguage && (
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-xl border border-primary/20">
                  <span className="text-lg">{nativeFlags[user.targetLanguage] || '🌍'}</span>
                  <div>
                    <p className="text-xs text-primary">Learning</p>
                    <p className="text-sm font-medium text-foreground">{user.targetLanguage}</p>
                  </div>
                </div>
              )}
              {user?.goal && (
                <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-xl">
                  <span className="text-lg">{goalIcons[user.goal] || '🎯'}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">Goal</p>
                    <p className="text-sm font-medium text-foreground">{user.goal}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-foreground mb-3">Statistics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-border">
              <CardContent className="p-4 text-center">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Weekly Activity Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Weekly Activity</h3>
            <div className="flex items-end justify-between gap-2 h-32">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const heights = [60, 80, 45, 90, 70, 30, 50]
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40"
                      style={{ height: `${heights[i]}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-2">
            {[
              { label: 'Premium', icon: Crown, page: 'premium' as const, desc: 'Upgrade your plan' },
              { label: 'Settings', icon: Settings, page: 'settings' as const, desc: 'Account preferences' },
            ].map((item, i) => (
              <button
                key={i}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition-colors"
                onClick={() => setCurrentPage(item.page)}
              >
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
            <Separator className="my-1" />
            <button
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 transition-colors"
              onClick={logout}
            >
              <LogOut className="w-5 h-5 text-destructive" />
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-destructive">Logout</p>
                <p className="text-xs text-muted-foreground">Sign out of your account</p>
              </div>
            </button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
