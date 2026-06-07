'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Shield,
  Zap,
  Check,
  X,
  Crown,
  Sparkles,
  MessageCircle,
  BookOpen,
  Award,
  Headphones,
  ArrowLeft,
} from 'lucide-react'

export default function PremiumPage() {
  const { setCurrentPage } = useAppStore()

  const freeFeatures = [
    { label: '5 AI chats per day', included: true },
    { label: 'Basic vocabulary lessons', included: true },
    { label: 'Grammar essentials', included: true },
    { label: 'Community access', included: true },
    { label: 'Progress tracking', included: true },
    { label: 'Speaking practice', included: false },
    { label: 'Advanced lessons', included: false },
    { label: 'Downloadable certificates', included: false },
    { label: 'Priority support', included: false },
    { label: 'No advertisements', included: false },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => setCurrentPage('dashboard')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-primary/10 to-accent/5 overflow-hidden">
          <CardContent className="p-8 sm:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Crown className="w-8 h-8 text-yellow-500" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Unlock Your Full Potential
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Get unlimited access to all features and accelerate your language learning
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <Card className="border-border h-full">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Free</h3>
                  <p className="text-sm text-muted-foreground">Get started at no cost</p>
                </div>
                <Badge variant="secondary">Current Plan</Badge>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Separator className="mb-6" />
              <ul className="space-y-3 mb-8">
                {freeFeatures.slice(0, 5).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{f.label}</span>
                  </li>
                ))}
                {freeFeatures.slice(5).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <X className="w-4 h-4 text-muted-foreground/50" />
                    <span className="text-muted-foreground">{f.label}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-full py-5" disabled>
                Current Plan
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Premium Plan */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <Card className="border-2 border-primary shadow-lg h-full relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> POPULAR
              </span>
            </div>
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Premium</h3>
                  <p className="text-sm text-muted-foreground">Unlock everything</p>
                </div>
                <Badge className="bg-primary/10 text-primary">
                  <Crown className="w-3 h-3 mr-1" /> Best Value
                </Badge>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">$9.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Separator className="mb-6" />
              <ul className="space-y-3 mb-8">
                {[
                  { icon: MessageCircle, label: 'Unlimited AI conversations' },
                  { icon: Headphones, label: 'Speaking practice with feedback' },
                  { icon: BookOpen, label: 'Advanced lessons & quizzes' },
                  { icon: Award, label: 'Downloadable certificates' },
                  { icon: Zap, label: 'Priority support' },
                  { icon: Shield, label: 'No advertisements' },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{f.label}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full rounded-full py-5 shadow-lg shadow-primary/25">
                Upgrade Now
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-3">
                30-day money-back guarantee
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Feature Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Feature Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-4 font-medium text-muted-foreground">Feature</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">Free</th>
                    <th className="text-center py-3 px-4 font-medium text-primary">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {freeFeatures.map((f, i) => (
                    <tr key={i} className="border-b border-border/50">
                      <td className="py-3 pr-4 text-foreground">{f.label}</td>
                      <td className="text-center py-3 px-4">
                        {f.included ? (
                          <Check className="w-4 h-4 text-primary mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground/50 mx-auto" />
                        )}
                      </td>
                      <td className="text-center py-3 px-4">
                        <Check className="w-4 h-4 text-primary mx-auto" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Guarantee Badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="text-center pb-8"
      >
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-muted rounded-full">
          <Shield className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">30-day money-back guarantee · Cancel anytime</span>
        </div>
      </motion.div>
    </div>
  )
}
