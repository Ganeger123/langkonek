import { create } from 'zustand'

export type Page = 'landing' | 'login' | 'register' | 'onboarding' | 'dashboard' | 'lessons' | 'lesson-detail' | 'ai-tutor' | 'community' | 'profile' | 'premium' | 'settings'

export interface User {
  name: string
  email: string
  nativeLanguage: string
  targetLanguage: string
  goal: string
  level: string
  xp: number
  streak: number
  avatar: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface AppState {
  currentPage: Page
  setCurrentPage: (page: Page) => void

  // Auth
  isAuthenticated: boolean
  user: User | null
  login: (email: string, password: string) => void
  register: (name: string, email: string, password: string) => void
  logout: () => void

  // Onboarding
  onboardingStep: number
  setOnboardingStep: (step: number) => void
  selectedNativeLanguage: string
  setSelectedNativeLanguage: (lang: string) => void
  selectedTargetLanguage: string
  setSelectedTargetLanguage: (lang: string) => void
  selectedGoal: string
  setSelectedGoal: (goal: string) => void

  // Lessons
  selectedCategory: string | null
  setSelectedCategory: (cat: string | null) => void
  selectedLesson: string | null
  setSelectedLesson: (lesson: string | null) => void

  // AI Tutor
  chatMessages: ChatMessage[]
  addChatMessage: (msg: ChatMessage) => void
  clearChatMessages: () => void
  selectedTutorLanguage: string
  setSelectedTutorLanguage: (lang: string) => void

  // Dashboard
  weeklyGoalProgress: number
  lessonsCompleted: number
  totalTimeStudied: string
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'landing',
  setCurrentPage: (page) => set({ currentPage: page }),

  // Auth
  isAuthenticated: false,
  user: null,
  login: (_email: string, _password: string) =>
    set({
      isAuthenticated: true,
      user: {
        name: 'Jean Pierre',
        email: _email,
        nativeLanguage: 'Haitian Creole',
        targetLanguage: 'English',
        goal: 'Work',
        level: 'A1',
        xp: 520,
        streak: 12,
        avatar: '',
      },
      currentPage: 'dashboard',
    }),
  register: (name: string, email: string, _password: string) =>
    set({
      isAuthenticated: true,
      user: {
        name,
        email,
        nativeLanguage: '',
        targetLanguage: '',
        goal: '',
        level: 'A1',
        xp: 0,
        streak: 0,
        avatar: '',
      },
      currentPage: 'onboarding',
    }),
  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
      currentPage: 'landing',
      chatMessages: [],
      onboardingStep: 1,
      selectedNativeLanguage: '',
      selectedTargetLanguage: '',
      selectedGoal: '',
      selectedCategory: null,
      selectedLesson: null,
    }),

  // Onboarding
  onboardingStep: 1,
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  selectedNativeLanguage: '',
  setSelectedNativeLanguage: (lang) => set({ selectedNativeLanguage: lang }),
  selectedTargetLanguage: '',
  setSelectedTargetLanguage: (lang) => set({ selectedTargetLanguage: lang }),
  selectedGoal: '',
  setSelectedGoal: (goal) => set({ selectedGoal: goal }),

  // Lessons
  selectedCategory: null,
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  selectedLesson: null,
  setSelectedLesson: (lesson) => set({ selectedLesson: lesson }),

  // AI Tutor
  chatMessages: [],
  addChatMessage: (msg) =>
    set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
  clearChatMessages: () => set({ chatMessages: [] }),
  selectedTutorLanguage: '',
  setSelectedTutorLanguage: (lang) => set({ selectedTutorLanguage: lang }),

  // Dashboard
  weeklyGoalProgress: 0,
  lessonsCompleted: 0,
  totalTimeStudied: '0h 0m',
}))
