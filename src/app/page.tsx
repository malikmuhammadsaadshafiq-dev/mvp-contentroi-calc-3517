'use client'

import { useState, useEffect } from 'react'
import { Calculator, LayoutDashboard, Settings, Menu, X } from 'lucide-react'
import { CalculatorPanel } from '@/components/CalculatorPanel'
import { DashboardPanel } from '@/components/DashboardPanel'
import { SettingsPanel } from '@/components/SettingsPanel'
import { Toast } from '@/components/Toast'

interface Project {
  id: string
  title: string
  creatorName: string
  platform: string
  views: number
  ctr: number
  trialConversion: number
  price: number
  productionCost: number
  createdAt: string
  calculatedMRR: number
  calculatedAdSpendEquivalent: number
  breakEvenMonths: number
}

interface UserSettings {
  displayName: string
  darkMode: boolean
}

const initialProjects: Project[] = [
  {
    id: '1',
    title: 'API Authentication Deep Dive',
    creatorName: 'Sarah Chen',
    platform: 'YouTube',
    views: 150,
    ctr: 8.5,
    trialConversion: 18,
    price: 49,
    productionCost: 600,
    createdAt: '2024-03-15',
    calculatedMRR: 1122.45,
    calculatedAdSpendEquivalent: 3367.35,
    breakEvenMonths: 0.5,
  },
  {
    id: '2',
    title: 'React Hooks Mastery',
    creatorName: 'Marcus Johnson',
    platform: 'Blog',
    views: 320,
    ctr: 4.2,
    trialConversion: 12,
    price: 29,
    productionCost: 400,
    createdAt: '2024-03-12',
    calculatedMRR: 468.48,
    calculatedAdSpendEquivalent: 1405.44,
    breakEvenMonths: 0.9,
  },
  {
    id: '3',
    title: 'SaaS Pricing Strategy Guide',
    creatorName: 'Emily Rodriguez',
    platform: 'YouTube',
    views: 89,
    ctr: 12.4,
    trialConversion: 22,
    price: 99,
    productionCost: 800,
    createdAt: '2024-03-10',
    calculatedMRR: 2405.83,
    calculatedAdSpendEquivalent: 7217.49,
    breakEvenMonths: 0.3,
  },
  {
    id: '4',
    title: 'Database Optimization Tips',
    creatorName: 'David Park',
    platform: 'Twitter/X',
    views: 450,
    ctr: 2.8,
    trialConversion: 8,
    price: 79,
    productionCost: 300,
    createdAt: '2024-03-08',
    calculatedMRR: 797.04,
    calculatedAdSpendEquivalent: 2391.12,
    breakEvenMonths: 0.4,
  },
  {
    id: '5',
    title: 'Customer Onboarding Flows',
    creatorName: 'Lisa Thompson',
    platform: 'LinkedIn',
    views: 210,
    ctr: 6.1,
    trialConversion: 15,
    price: 59,
    productionCost: 500,
    createdAt: '2024-03-05',
    calculatedMRR: 1135.85,
    calculatedAdSpendEquivalent: 3407.55,
    breakEvenMonths: 0.4,
  },
  {
    id: '6',
    title: 'Webhook Integration Tutorial',
    creatorName: 'James Wilson',
    platform: 'YouTube',
    views: 125,
    ctr: 9.2,
    trialConversion: 20,
    price: 39,
    productionCost: 550,
    createdAt: '2024-03-01',
    calculatedMRR: 897.00,
    calculatedAdSpendEquivalent: 2691.00,
    breakEvenMonths: 0.6,
  },
  {
    id: '7',
    title: 'Analytics Dashboard Setup',
    creatorName: 'Anna Kumar',
    platform: 'Blog',
    views: 275,
    ctr: 3.9,
    trialConversion: 14,
    price: 69,
    productionCost: 450,
    createdAt: '2024-02-28',
    calculatedMRR: 1041.59,
    calculatedAdSpendEquivalent: 3124.77,
    breakEvenMonths: 0.4,
  },
  {
    id: '8',
    title: 'Security Best Practices',
    creatorName: 'Michael Brown',
    platform: 'YouTube',
    views: 95,
    ctr: 15.8,
    trialConversion: 25,
    price: 89,
    productionCost: 700,
    createdAt: '2024-02-25',
    calculatedMRR: 3349.38,
    calculatedAdSpendEquivalent: 10048.14,
    breakEvenMonths: 0.2,
  },
  {
    id: '9',
    title: 'Team Collaboration Guide',
    creatorName: 'Jennifer Lee',
    platform: 'Twitter/X',
    views: 380,
    ctr: 2.5,
    trialConversion: 10,
    price: 49,
    productionCost: 350,
    createdAt: '2024-02-22',
    calculatedMRR: 465.50,
    calculatedAdSpendEquivalent: 1396.50,
    breakEvenMonths: 0.8,
  },
  {
    id: '10',
    title: 'API Rate Limiting Explained',
    creatorName: 'Robert Taylor',
    platform: 'YouTube',
    views: 175,
    ctr: 7.4,
    trialConversion: 16,
    price: 59,
    productionCost: 480,
    createdAt: '2024-02-20',
    calculatedMRR: 1225.12,
    calculatedAdSpendEquivalent: 3675.36,
    breakEvenMonths: 0.4,
  },
  {
    id: '11',
    title: 'Custom Domain Configuration',
    creatorName: 'Maria Garcia',
    platform: 'Blog',
    views: 145,
    ctr: 5.8,
    trialConversion: 19,
    price: 29,
    productionCost: 320,
    createdAt: '2024-02-18',
    calculatedMRR: 464.09,
    calculatedAdSpendEquivalent: 1392.27,
    breakEvenMonths: 0.7,
  },
  {
    id: '12',
    title: 'SSO Implementation Guide',
    creatorName: 'Christopher Lee',
    platform: 'YouTube',
    views: 110,
    ctr: 11.2,
    trialConversion: 21,
    price: 129,
    productionCost: 900,
    createdAt: '2024-02-15',
    calculatedMRR: 3341.28,
    calculatedAdSpendEquivalent: 10023.84,
    breakEvenMonths: 0.3,
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [settings, setSettings] = useState<UserSettings>({
    displayName: '',
    darkMode: true,
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const savedProjects = localStorage.getItem('contentroi-projects')
    const savedSettings = localStorage.getItem('contentroi-settings')
    
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects))
      } catch {
        setProjects(initialProjects)
      }
    } else {
      setProjects(initialProjects)
    }

    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings))
      } catch {
        setSettings({ displayName: '', darkMode: true })
      }
    }

    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('contentroi-projects', JSON.stringify(projects))
    }
  }, [projects, loading])

  useEffect(() => {
    localStorage.setItem('contentroi-settings', JSON.stringify(settings))
  }, [settings])

  const handleSaveProject = (project: Project) => {
    setProjects([project, ...projects])
    setToast({ message: 'Project saved successfully', type: 'success' })
    setActiveTab('dashboard')
  }

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id))
    setToast({ message: 'Project deleted', type: 'success' })
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(projects, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const tabs = [
    { id: 'home', label: 'Calculator', icon: Calculator },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="skeleton h-8 w-3/4 rounded"></div>
          <div className="skeleton h-32 rounded"></div>
          <div className="skeleton h-32 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <nav className="sticky top-0 z-40 bg-[#0d1117]/95 backdrop-blur border-b border-[#30363d] h-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#238636] rounded-md flex items-center justify-center border border-[#3fb950]/30">
                <span className="text-white font-bold text-sm">CR</span>
              </div>
              <span className="text-[#c9d1d9] font-semibold text-lg tracking-tight">ContentROI Calc</span>
            </div>

            <div className="hidden sm:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#3fb950]/10 text-[#3fb950]'
                        : 'text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#161b22]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 text-[#8b949e] hover:text-[#c9d1d9]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#161b22] border-b border-[#30363d] px-4 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex items-center gap-2 w-full px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#3fb950]/10 text-[#3fb950]'
                      : 'text-[#8b949e] hover:text-[#c9d1d9]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <CalculatorPanel onSave={handleSaveProject} />
        )}
        
        {activeTab === 'dashboard' && (
          <DashboardPanel
            projects={projects}
            onDelete={handleDeleteProject}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        )}
        
        {activeTab === 'settings' && (
          <SettingsPanel
            settings={settings}
            onUpdateSettings={setSettings}
            onExport={handleExport}
          />
        )}
      </main>

      <footer className="border-t border-[#30363d] mt-auto py-6 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#6e7681] text-sm">
            © 2024 ContentROI Calc. Built for SaaS founders.
          </p>
          <p className="text-[#6e7681] text-xs flex items-center gap-2">
            <span>Inspired by community feedback from</span>
            <a 
              href="https://reddit.com/r/SaaS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#3fb950] hover:underline"
            >
              r/SaaS
            </a>
          </p>
        </div>
      </footer>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}