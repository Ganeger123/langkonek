'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  Mail,
  Lock,
  Bell,
  Moon,
  Volume2,
  Globe,
  Shield,
  Trash2,
  LogOut,
} from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const { setCurrentPage, logout, user } = useAppStore()
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [soundEffects, setSoundEffects] = useState(true)
  const [dataSharing, setDataSharing] = useState(false)

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Back */}
      <button
        onClick={() => setCurrentPage('dashboard')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Account Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Mail className="w-4 h-4" /> Account
            </h3>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="settings-email">Email Address</Label>
              <div className="flex gap-2">
                <Input id="settings-email" type="email" defaultValue={user?.email || 'user@example.com'} className="flex-1" />
                <Button variant="outline" size="sm">Update</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="settings-password">Change Password</Label>
              <div className="flex gap-2">
                <Input id="settings-password" type="password" placeholder="New password" className="flex-1" />
                <Button variant="outline" size="sm">
                  <Lock className="w-4 h-4 mr-1" /> Change
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Preferences Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Bell className="w-4 h-4" /> Preferences
            </h3>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Notifications</p>
                <p className="text-xs text-muted-foreground">Receive daily reminders and updates</p>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Switch to dark theme</p>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Sound Effects</p>
                <p className="text-xs text-muted-foreground">Play sounds for correct answers</p>
              </div>
              <Switch checked={soundEffects} onCheckedChange={setSoundEffects} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Language Settings */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Globe className="w-4 h-4" /> Language Settings
            </h3>
            <Separator />
            <div className="space-y-2">
              <Label>Native Language</Label>
              <Select defaultValue="Haitian Creole">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Haitian Creole">🇭🇹 Haitian Creole</SelectItem>
                  <SelectItem value="French">🇫🇷 French</SelectItem>
                  <SelectItem value="English">🇺🇸 English</SelectItem>
                  <SelectItem value="Spanish">🇪🇸 Spanish</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Language to Learn</Label>
              <Select defaultValue="English">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">🇺🇸 English</SelectItem>
                  <SelectItem value="Spanish">🇪🇸 Spanish</SelectItem>
                  <SelectItem value="French">🇫🇷 French</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Privacy */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <Card className="border-border">
          <CardContent className="p-6 space-y-5">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-4 h-4" /> Privacy
            </h3>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Data Sharing</p>
                <p className="text-xs text-muted-foreground">Share usage data to improve the app</p>
              </div>
              <Switch checked={dataSharing} onCheckedChange={setDataSharing} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <Card className="border-destructive/30">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-destructive flex items-center gap-2">
              <Trash2 className="w-4 h-4" /> Danger Zone
            </h3>
            <Separator />
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="rounded-full" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </Button>
              <Button variant="destructive" className="rounded-full">
                <Trash2 className="w-4 h-4 mr-2" /> Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
