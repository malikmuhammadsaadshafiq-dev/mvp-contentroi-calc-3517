'use client'

import { useState, useEffect } from 'react'
import { Download, User, Github } from 'lucide-react'

interface Settings {
  displayName: string
  darkMode: boolean
}

interface SettingsPanelProps {
  settings: Settings
  onUpdateSettings: (settings: Settings) => void
  onExport: () => void
}

export function SettingsPanel({ settings, onUpdateSettings, onExport }: SettingsPanelProps) {
  const [localSettings, setLocalSettings] = useState(settings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setLocalSettings(settings)
  }, [settings])

  const handleSave = () => {
    onUpdateSettings(localSettings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
        <h2 className="text-lg font-semibold text-[#c9d1d9] mb-6">Profile Settings</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-[#8b949e] mb-1.5">Display Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e7681]" />
              <input
                type="text"
                value={localSettings.displayName}
                onChange={(e) => setLocalSettings({ ...localSettings, displayName: e.target.value })}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-md pl-10 pr-4 py-2 text-[#c9d1d9] text-sm focus:outline-none focus:border-[#3fb950] focus:ring-1 focus:ring-[#3fb950]/30"
                placeholder="e.g., Alex Developer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-[#30363d]">
            <div>
              <div className="text-[#c9d1d9] font-medium mb-1">Dark Mode</div>
              <div className="text-[#8b949e] text-sm">Toggle terminal theme intensity</div>
            </div>
            <button
              onClick={() => setLocalSettings({ ...localSettings, darkMode: !localSettings.darkMode })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${localSettings.darkMode ? 'bg-[#3fb950]' : 'bg-[#30363d]'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${localSettings.darkMode ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-[#238636] hover:bg-[#2ea043] text-white font-medium py-2.5 px-4 rounded-md border border-[#3fb950]/30 transition-colors"
          >
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
        <h2 className="text-lg font-semibold text-[#c9d1d9] mb-6">Data Management</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[#c9d1d9] font-medium mb-1">Export Data</div>
              <div className="text-[#8b949e] text-sm">Download all your calculations as JSON</div>
            </div>
            <button
              onClick={onExport}
              className="flex items-center gap-2 px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-md text-[#c9d1d9] hover:border-[#8b949e] transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
        <h2 className="text-lg font-semibold text-[#c9d1d9] mb-4">About</h2>
        <p className="text-[#8b949e] text-sm leading-relaxed mb-4">
          ContentROI Calc helps SaaS founders understand the true value of targeted content marketing. 
          Built to prove that quality engagement beats vanity metrics.
        </p>
        <div className="flex items-center gap-2 text-[#6e7681] text-xs">
          <span>Inspired by community feedback</span>
          <span className="text-[#30363d]">•</span>
          <a 
            href="https://reddit.com/r/SaaS" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#3fb950] hover:underline flex items-center gap-1"
          >
            <Github className="w-3 h-3" />
            r/SaaS
          </a>
        </div>
      </div>
    </div>
  )
}