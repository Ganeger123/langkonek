'use client'

import { useState } from 'react'
import { useAppStore, type Page } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Globe,
  Home,
  BookOpen,
  MessageCircle,
  Users,
  Menu,
  Crown,
  Settings,
  LogOut,
  User,
  type LucideIcon,
} from 'lucide-react'

interface NavItem {
  page: Page
  label: string
  icon: LucideIcon
}

const navItems: NavItem[] = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'lessons', label: 'Lessons', icon: BookOpen },
  { page: 'ai-tutor', label: 'AI Tutor', icon: MessageCircle },
  { page: 'community', label: 'Community', icon: Users },
]

function NavLinks({
  mobile = false,
  currentPage,
  setCurrentPage,
  onNavigate,
}: {
  mobile?: boolean
  currentPage: Page
  setCurrentPage: (page: Page) => void
  onNavigate?: () => void
}) {
  return (
    <>
      {navItems.map((item) => (
        <button
          key={item.page}
          onClick={() => {
            setCurrentPage(item.page)
            onNavigate?.()
          }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentPage === item.page
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          } ${mobile ? 'w-full' : ''}`}
        >
          <item.icon className="w-4 h-4" />
          {item.label}
        </button>
      ))}
    </>
  )
}

export default function Navigation() {
  const { currentPage, setCurrentPage, user, logout } = useAppStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentPage('dashboard')}
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block">LangKonek</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLinks currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 hover:bg-muted rounded-lg p-1.5 transition-colors">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:block text-sm font-medium text-foreground">
                    {user?.name?.split(' ')[0]}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => setCurrentPage('profile')}>
                  <User className="w-4 h-4 mr-2" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentPage('premium')}>
                  <Crown className="w-4 h-4 mr-2" /> Premium
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentPage('settings')}>
                  <Settings className="w-4 h-4 mr-2" /> Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex items-center gap-2 mb-8 mt-4">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-lg font-bold text-foreground">LangKonek</span>
                </div>
                <div className="space-y-1">
                  <NavLinks
                    mobile
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    onNavigate={() => setMobileOpen(false)}
                  />
                </div>
                <div className="border-t border-border mt-6 pt-6 space-y-1">
                  <button
                    onClick={() => { setCurrentPage('profile'); setMobileOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted w-full"
                  >
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <button
                    onClick={() => { setCurrentPage('premium'); setMobileOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted w-full"
                  >
                    <Crown className="w-4 h-4" /> Premium
                  </button>
                  <button
                    onClick={() => { setCurrentPage('settings'); setMobileOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted w-full"
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                  <button
                    onClick={() => { logout(); setMobileOpen(false) }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 w-full"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
