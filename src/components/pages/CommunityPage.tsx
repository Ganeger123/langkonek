'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { MessageCircle, Search, Globe, Filter } from 'lucide-react'

const sampleUsers = [
  { id: 1, name: 'Marie Claude', nativeLanguage: 'Haitian Creole', learningLanguage: 'English', country: 'Haiti', online: true, avatar: '👩🏾' },
  { id: 2, name: 'Jean Baptiste', nativeLanguage: 'Haitian Creole', learningLanguage: 'Spanish', country: 'Haiti', online: true, avatar: '👨🏾' },
  { id: 3, name: 'Sophie Antoine', nativeLanguage: 'French', learningLanguage: 'English', country: 'France', online: false, avatar: '👩🏻' },
  { id: 4, name: 'Carlos Rivera', nativeLanguage: 'Spanish', learningLanguage: 'French', country: 'Mexico', online: true, avatar: '👨🏻' },
  { id: 5, name: 'Pierre Louis', nativeLanguage: 'Haitian Creole', learningLanguage: 'English', country: 'USA', online: false, avatar: '👨🏾' },
  { id: 6, name: 'Amara Diallo', nativeLanguage: 'French', learningLanguage: 'Spanish', country: 'Senegal', online: true, avatar: '👩🏾' },
  { id: 7, name: 'Ricardo Gomez', nativeLanguage: 'Spanish', learningLanguage: 'English', country: 'Dominican Republic', online: true, avatar: '👨🏽' },
  { id: 8, name: 'Nathalie François', nativeLanguage: 'Haitian Creole', learningLanguage: 'French', country: 'Canada', online: false, avatar: '👩🏾' },
]

const nativeFlags: Record<string, string> = {
  'Haitian Creole': '🇭🇹',
  'French': '🇫🇷',
  'English': '🇺🇸',
  'Spanish': '🇪🇸',
}

const learningFlags: Record<string, string> = {
  'English': '🇺🇸',
  'Spanish': '🇪🇸',
  'French': '🇫🇷',
}

export default function CommunityPage() {
  const { setCurrentPage } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterNative, setFilterNative] = useState('')
  const [filterLearning, setFilterLearning] = useState('')

  const filteredUsers = sampleUsers.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesNative = !filterNative || u.nativeLanguage === filterNative
    const matchesLearning = !filterLearning || u.learningLanguage === filterLearning
    return matchesSearch && matchesNative && matchesLearning
  })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Community</h1>
        <p className="text-muted-foreground mt-1">Find language partners and practice together</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-full"
          />
        </div>
        <Select value={filterNative} onValueChange={setFilterNative}>
          <SelectTrigger className="w-full sm:w-48 rounded-full">
            <Filter className="w-4 h-4 mr-1" />
            <SelectValue placeholder="Native Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Languages</SelectItem>
            <SelectItem value="Haitian Creole">🇭🇹 Haitian Creole</SelectItem>
            <SelectItem value="French">🇫🇷 French</SelectItem>
            <SelectItem value="English">🇺🇸 English</SelectItem>
            <SelectItem value="Spanish">🇪🇸 Spanish</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterLearning} onValueChange={setFilterLearning}>
          <SelectTrigger className="w-full sm:w-48 rounded-full">
            <Globe className="w-4 h-4 mr-1" />
            <SelectValue placeholder="Learning" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Languages</SelectItem>
            <SelectItem value="English">🇺🇸 English</SelectItem>
            <SelectItem value="Spanish">🇪🇸 Spanish</SelectItem>
            <SelectItem value="French">🇫🇷 French</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* User Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((u, i) => (
          <motion.div
            key={u.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
          >
            <Card className="border-border hover:shadow-md transition-all">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/10 text-lg">
                        {u.avatar}
                      </AvatarFallback>
                    </Avatar>
                    {u.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-foreground">{u.name}</h4>
                    <p className="text-xs text-muted-foreground">{u.country}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs gap-1">
                    {nativeFlags[u.nativeLanguage]} Native: {u.nativeLanguage}
                  </Badge>
                  <Badge variant="secondary" className="text-xs gap-1 bg-primary/10 text-primary">
                    {learningFlags[u.learningLanguage]} Learning: {u.learningLanguage}
                  </Badge>
                </div>
                <Button
                  className="w-full rounded-full text-sm"
                  size="sm"
                  onClick={() => setCurrentPage('ai-tutor')}
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1" /> Chat
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No partners found matching your filters.</p>
          <Button
            variant="outline"
            className="mt-4 rounded-full"
            onClick={() => {
              setSearchQuery('')
              setFilterNative('')
              setFilterLearning('')
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
