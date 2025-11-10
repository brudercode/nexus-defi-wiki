
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Menu,
  X,
  Search,
  Home,
  Code,
  Zap,
  Shield,
  Users,
  Globe,
  BookOpen,
  ArrowRight,
  Settings,
  Moon,
  Sun,
  Github,
  ExternalLink
} from 'lucide-react'
import { useTheme } from 'next-themes'

interface WikiLayoutProps {
  children: React.ReactNode
}

const navigation = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Overview', href: '/', icon: Home },
      { title: 'Installation', href: '/installation', icon: Settings },
      { title: 'Quick Start', href: '/quickstart', icon: Zap },
    ]
  },
  {
    title: 'Core Documentation',
    items: [
      { title: 'Architecture', href: '/architecture', icon: Code },
      { title: 'Features', href: '/features', icon: Zap },
      { title: 'Security', href: '/security', icon: Shield },
      { title: 'Multi-Chain', href: '/multichain', icon: Globe },
    ]
  },
  {
    title: 'Community & Governance',
    items: [
      { title: 'Governance', href: '/governance', icon: Users },
      { title: 'Contributing', href: '/contributing', icon: ArrowRight },
      { title: 'Roadmap', href: '/roadmap', icon: ArrowRight },
    ]
  },
  {
    title: 'API & Integration',
    items: [
      { title: 'API Reference', href: '/api', icon: BookOpen },
      { title: 'SDK Documentation', href: '/sdk', icon: Code },
    ]
  }
]

export function WikiLayout({ children }: WikiLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { setTheme, theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredNavigation = navigation.map(section => ({
    ...section,
    items: section.items.filter(item =>
      item.title.toLowerCase().includes(searchQuery?.toLowerCase() ?? '')
    )
  })).filter(section => section.items.length > 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 bg-card border-r border-border z-50 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="flex h-full flex-col">
          {/* Logo and close button */}
          <div className="flex items-center justify-between p-4 border-b">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm">Nexus DeFi</span>
                <span className="text-xs text-muted-foreground">Vault Wiki</span>
              </div>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 custom-scrollbar">
            <div className="p-4 space-y-6">
              {filteredNavigation.map((section, sectionIndex) => (
                <div key={sectionIndex} className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item, itemIndex) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href

                      return (
                        <Link
                          key={itemIndex}
                          href={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors hover:bg-muted",
                            isActive
                              ? "bg-primary text-primary-foreground hover:bg-primary/90"
                              : "text-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="p-4 border-t space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Theme</span>
              {mounted && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="h-8 w-8 p-0"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              asChild
            >
              <Link href="https://github.com/nexus-defi-vault" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                GitHub
                <ExternalLink className="h-3 w-3 ml-auto" />
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
          <div className="flex h-14 items-center px-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden mr-2"
            >
              <Menu className="h-4 w-4" />
            </Button>

            <div className="flex-1" />

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="https://github.com/nexus-defi-vault" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 max-w-5xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
