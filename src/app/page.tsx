'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import Navigation from '@/components/Navigation'
import LandingPage from '@/components/pages/LandingPage'
import LoginPage from '@/components/pages/LoginPage'
import RegisterPage from '@/components/pages/RegisterPage'
import OnboardingPage from '@/components/pages/OnboardingPage'
import DashboardPage from '@/components/pages/DashboardPage'
import LessonsPage from '@/components/pages/LessonsPage'
import LessonDetailPage from '@/components/pages/LessonDetailPage'
import AITutorPage from '@/components/pages/AITutorPage'
import CommunityPage from '@/components/pages/CommunityPage'
import ProfilePage from '@/components/pages/ProfilePage'
import PremiumPage from '@/components/pages/PremiumPage'
import SettingsPage from '@/components/pages/SettingsPage'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

function AppContent() {
  const { currentPage, isAuthenticated } = useAppStore()

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage />
      case 'login':
        return <LoginPage />
      case 'register':
        return <RegisterPage />
      case 'onboarding':
        return <OnboardingPage />
      case 'dashboard':
        return <DashboardPage />
      case 'lessons':
        return <LessonsPage />
      case 'lesson-detail':
        return <LessonDetailPage />
      case 'ai-tutor':
        return <AITutorPage />
      case 'community':
        return <CommunityPage />
      case 'profile':
        return <ProfilePage />
      case 'premium':
        return <PremiumPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <LandingPage />
    }
  }

  const showNav = isAuthenticated && !['landing', 'login', 'register', 'onboarding'].includes(currentPage)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showNav && <Navigation />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default function Home() {
  return <AppContent />
}
