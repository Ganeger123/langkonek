'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Send,
  Sparkles,
  BookOpen,
  MessageCircle,
  Mic,
  Lightbulb,
  Globe,
} from 'lucide-react'

const suggestedPrompts = [
  'Help me practice ordering food at a restaurant',
  'Correct my grammar mistakes',
  'Teach me 5 new vocabulary words',
  'Practice a job interview conversation',
]

const aiResponses: Record<string, string> = {
  default: "That's great! Let me help you practice. Try forming a complete sentence using the word you just learned. I'll give you feedback on your grammar and vocabulary!",
  grammar: "Good try! Here's a correction: In English, we say 'I am going to school' rather than 'I go to school' when talking about an action happening right now. The present continuous tense uses 'am/is/are + verb-ing'. Try again!",
  vocabulary: "Here are 5 useful vocabulary words for you:\n\n1. **Accomplish** - to achieve something\n2. **Determine** - to decide firmly\n3. **Significant** - important or noticeable\n4. **Establish** - to set up or create\n5. **Demonstrate** - to show clearly\n\nTry using one in a sentence!",
  restaurant: "Great choice! Let's practice ordering food. 🍽️\n\n**Waiter:** Welcome to our restaurant! Can I take your order?\n\n**You:** (Try responding in English!)\n\nRemember:\n- \"I would like...\" is polite\n- \"Can I have...\" is also good\n- \"I'll have...\" is natural and common",
  interview: "Let's practice a job interview! 💼\n\n**Interviewer:** Tell me about yourself.\n\n**Tips for answering:**\n- Start with your current role or status\n- Mention 1-2 key achievements\n- Explain why you're interested in this opportunity\n\nTry your answer and I'll help you improve it!",
}

export default function AITutorPage() {
  const { user, chatMessages, addChatMessage, selectedTutorLanguage, setSelectedTutorLanguage } = useAppStore()
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const firstName = user?.name?.split(' ')[0] || 'Learner'

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const getAIResponse = (userMessage: string) => {
    const lower = userMessage.toLowerCase()
    if (lower.includes('vocabulary') || lower.includes('new words') || lower.includes('5 new')) {
      return aiResponses.vocabulary
    }
    if (lower.includes('restaurant') || lower.includes('food') || lower.includes('order')) {
      return aiResponses.restaurant
    }
    if (lower.includes('interview') || lower.includes('job')) {
      return aiResponses.interview
    }
    if (lower.includes('grammar') || lower.includes('correct') || lower.includes('mistake')) {
      return aiResponses.grammar
    }
    return aiResponses.default
  }

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    addChatMessage({ role: 'user', content: userMsg })
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response = getAIResponse(userMsg)
      addChatMessage({ role: 'assistant', content: response })
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt)
    addChatMessage({ role: 'user', content: prompt })
    setIsTyping(true)

    setTimeout(() => {
      const response = getAIResponse(prompt)
      addChatMessage({ role: 'assistant', content: response })
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const languages = [
    { code: 'English', flag: '🇺🇸' },
    { code: 'Spanish', flag: '🇪🇸' },
    { code: 'French', flag: '🇫🇷' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 mb-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">AI Language Tutor</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Chat with your AI tutor to practice and improve
          </p>
        </div>

        {/* Language Selection */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground mr-1">Practice in:</span>
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={selectedTutorLanguage === lang.code ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => setSelectedTutorLanguage(lang.code)}
            >
              {lang.flag} {lang.code}
            </Button>
          ))}
        </div>

        {/* Feature Badges */}
        <div className="flex gap-2 flex-wrap">
          {[
            { icon: Sparkles, label: 'Grammar Correction' },
            { icon: BookOpen, label: 'Vocabulary Tips' },
            { icon: Mic, label: 'Pronunciation' },
            { icon: MessageCircle, label: 'Conversation' },
          ].map((feat, i) => (
            <Badge key={i} variant="secondary" className="gap-1 text-xs">
              <feat.icon className="w-3 h-3" />
              {feat.label}
            </Badge>
          ))}
        </div>
      </motion.div>

      {/* Chat Area */}
      <Card className="flex-1 border-border flex flex-col min-h-0 overflow-hidden">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[calc(100vh-20rem)]">
          {chatMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                Hello, {firstName}! 👋
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                What would you like to practice today? Choose a prompt below or type your own message.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-md">
                {suggestedPrompts.map((prompt, i) => (
                  <button
                    key={i}
                    className="text-left px-4 py-3 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-colors text-sm text-foreground"
                    onClick={() => handleSuggestedPrompt(prompt)}
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-primary inline mr-1.5" />
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {chatMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    {msg.content.split('\n').map((line, j) => (
                      <p key={j} className={j > 0 ? 'mt-1' : ''}>
                        {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </CardContent>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-1 rounded-full px-5"
              disabled={isTyping}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="rounded-full px-4"
              size="icon"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
