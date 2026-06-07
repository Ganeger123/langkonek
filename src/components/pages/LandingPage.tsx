'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Briefcase,
  GraduationCap,
  Plane,
  Home,
  ChevronRight,
  Globe,
  MessageCircle,
  Users,
  Star,
  Shield,
  Zap,
  BookOpen,
  Award,
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
}

export default function LandingPage() {
  const { setCurrentPage } = useAppStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">LangKonek</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" onClick={() => setCurrentPage('login')}>Log In</Button>
              <Button onClick={() => setCurrentPage('register')}>Start Free</Button>
            </div>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="space-y-1.5">
                <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-6 h-0.5 bg-foreground transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-3">
            <a href="#features" className="block py-2 text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="block py-2 text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#testimonials" className="block py-2 text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" className="block py-2 text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <Button variant="ghost" className="w-full" onClick={() => { setCurrentPage('login'); setMobileMenuOpen(false) }}>Log In</Button>
            <Button className="w-full" onClick={() => { setCurrentPage('register'); setMobileMenuOpen(false) }}>Start Free</Button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex justify-center gap-3 mb-6">
                {['🇺🇸', '🇪🇸', '🇫🇷', '🇭🇹'].map((flag, i) => (
                  <motion.span
                    key={i}
                    className="text-3xl sm:text-4xl"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.15, type: 'spring' }}
                  >
                    {flag}
                  </motion.span>
                ))}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
                Learn English, Spanish, and <span className="text-primary">French with AI</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                Practice speaking, improve grammar, and connect with language partners. Built for Haitian learners who want to unlock new opportunities.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                  onClick={() => setCurrentPage('register')}
                >
                  Start Learning Free <ChevronRight className="ml-1 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-full"
                >
                  Watch Demo
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">No credit card required · Free forever plan</p>
            </motion.div>
          </div>
        </section>

        {/* Why Learn Languages Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Why Learn a New Language?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Language skills open doors to better opportunities for Haitians at home and abroad.
              </p>
            </motion.div>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                { icon: Briefcase, title: 'Career Growth', desc: 'Access higher-paying jobs in tourism, NGOs, and international business.', color: 'text-primary' },
                { icon: GraduationCap, title: 'Education', desc: 'Study at universities abroad and access online learning resources.', color: 'text-blue-500' },
                { icon: Plane, title: 'Travel', desc: 'Navigate confidently in any country and connect with people worldwide.', color: 'text-orange-500' },
                { icon: Home, title: 'Immigration', desc: 'Pass language tests for visas and integrate into new communities.', color: 'text-purple-500' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-border hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground">Three simple steps to start your language journey</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {[
                { step: 1, title: 'Choose Your Language', desc: 'Select your native language and the language you want to learn.', icon: Globe, emoji: '🌍' },
                { step: 2, title: 'Practice with AI', desc: 'Chat with our AI tutor, get instant feedback, and improve your skills.', icon: MessageCircle, emoji: '🤖' },
                { step: 3, title: 'Connect & Grow', desc: 'Find language partners and track your progress towards fluency.', icon: Users, emoji: '🚀' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-3xl">{item.emoji}</span>
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                What Our Students Say
              </h2>
              <p className="text-lg text-muted-foreground">Hear from Haitian learners who transformed their lives</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Marie Claude', location: 'Port-au-Prince 🇭🇹', quote: 'LangKonek helped me pass my English exam for the nursing program. The AI tutor is like having a teacher available 24/7!', avatar: '👩🏾' },
                { name: 'Jean Baptiste', location: 'Cap-Haïtien 🇭🇹', quote: 'I needed Spanish for my tourism business. After 3 months, I can now serve Spanish-speaking customers confidently.', avatar: '👨🏾' },
                { name: 'Sophie Antoinette', location: 'Miami 🇺🇸', quote: 'As a Haitian in the diaspora, I wanted my kids to learn French. LangKonek makes it fun and engaging for the whole family.', avatar: '👩🏾‍🦱' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-border"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">&ldquo;{item.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-lg">
                      {item.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Simple, Affordable Pricing
              </h2>
              <p className="text-lg text-muted-foreground">Start free and upgrade when you&apos;re ready</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Free Plan */}
              <motion.div
                className="bg-white rounded-2xl p-8 border border-border shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-foreground mb-1">Free</h3>
                <p className="text-muted-foreground mb-6">Get started at no cost</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {['5 AI chats per day', 'Basic vocabulary lessons', 'Grammar essentials', 'Community access', 'Progress tracking'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full rounded-full py-5" onClick={() => setCurrentPage('register')}>
                  Get Started Free
                </Button>
              </motion.div>

              {/* Premium Plan */}
              <motion.div
                className="bg-white rounded-2xl p-8 border-2 border-primary shadow-lg relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">POPULAR</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Premium</h3>
                <p className="text-muted-foreground mb-6">Unlock your full potential</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">$9.99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {['Unlimited AI conversations', 'Speaking practice with feedback', 'Advanced lessons & quizzes', 'Downloadable certificates', 'Priority support', 'No advertisements'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full rounded-full py-5 shadow-lg shadow-primary/25" onClick={() => setCurrentPage('register')}>
                  Upgrade to Premium
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-12"
              {...fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
            </motion.div>
            <Accordion type="single" collapsible className="space-y-4">
              {[
                { q: 'Is LangKonek really free?', a: 'Yes! Our free plan includes 5 AI conversations per day, basic lessons, and community access. You can learn effectively without paying anything.' },
                { q: 'Can I learn multiple languages at once?', a: 'Absolutely! You can switch between English, Spanish, and French at any time. Premium users can practice all languages simultaneously.' },
                { q: 'How does the AI tutor work?', a: 'Our AI tutor chats with you in your target language, corrects your mistakes, suggests vocabulary, and adapts to your level. It\'s like having a personal language teacher available 24/7.' },
                { q: 'Is the content relevant for Haitian learners?', a: 'Yes! We\'ve designed our curriculum with Haitian learners in mind, including Creole translations, culturally relevant examples, and scenarios common for Haitians at home and in the diaspora.' },
                { q: 'Can I use LangKonek offline?', a: 'Premium users can download lessons for offline practice. The AI tutor and community features require an internet connection.' },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl px-6 border border-border">
                  <AccordionTrigger className="text-left text-foreground font-medium hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeInUp} viewport={{ once: true }}>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Ready to Start Your Language Journey?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of Haitian learners building a brighter future through language.
              </p>
              <Button
                size="lg"
                className="text-lg px-10 py-6 rounded-full shadow-lg shadow-primary/25"
                onClick={() => setCurrentPage('register')}
              >
                Start Learning for Free <ChevronRight className="ml-1 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground/70 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-white">LangKonek</span>
              </div>
              <p className="text-sm">Empowering Haitian learners to connect with the world through language.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Tutor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Connect</h4>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm">&copy; 2025 LangKonek. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
