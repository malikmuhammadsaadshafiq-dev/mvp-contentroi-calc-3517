'use client'

import { useState, useMemo } from 'react'
import { Search, BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react'
import { ProjectCard } from './ProjectCard'
import { formatCurrency } from '@/lib/utils'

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

interface DashboardPanelProps {
  projects: Project[]
  onDelete: (id: string) => void
  searchQuery: string
  setSearchQuery: (q: string) => void
  sortBy: string
  setSortBy: (s: string) => void
}

export function DashboardPanel({ 
  projects, 
  onDelete, 
  searchQuery, 
  setSearchQuery,
  sortBy,
  setSortBy 
}: DashboardPanelProps) {
  const filteredAndSorted = useMemo(() => {
    let result = projects.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.platform.toLowerCase().includes(searchQuery.toLowerCase())
    )

    result.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'mrr':
          return b.calculatedMRR - a.calculatedMRR
        case 'views':
          return b.views - a.views
        case 'roi':
          return b.calculatedAdSpendEquivalent - a.calculatedAdSpendEquivalent
        default:
          return 0
      }
    })

    return result
  }, [projects, searchQuery, sortBy])

  const stats = useMemo(() => {
    const totalMRR = projects.reduce((sum, p) => sum + p.calculatedMRR, 0)
    const totalAdValue = projects.reduce((sum, p) => sum + p.calculatedAdSpendEquivalent, 0)
    const avgCTR = projects.length > 0 ? projects.reduce((sum, p) => sum + p.ctr, 0) / projects.length : 0
    const totalViews = projects.reduce((sum, p) => sum + p.views, 0)

    return { totalMRR, totalAdValue, avgCTR, totalViews }
  }, [projects])

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#8b949e] text-sm">Total Content Pieces</span>
            <BarChart3 className="w-4 h-4 text-[#3fb950]" />
          </div>
          <div className="text-2xl font-bold text-[#c9d1d9] font-mono">{projects.length}</div>
        </div>
        
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#8b949e] text-sm">Combined MRR</span>
            <DollarSign className="w-4 h-4 text-[#3fb950]" />
          </div>
          <div className="text-2xl font-bold text-[#3fb950] font-mono">{formatCurrency(stats.totalMRR)}/mo</div>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#8b949e] text-sm">Ad Value Generated</span>
            <TrendingUp className="w-4 h-4 text-[#3fb950]" />
          </div>
          <div className="text-2xl font-bold text-[#c9d1d9] font-mono">{formatCurrency(stats.totalAdValue)}</div>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#8b949e] text-sm">Avg CTR</span>
            <Users className="w-4 h-4 text-[#3fb950]" />
          </div>
          <div className="text-2xl font-bold text-[#c9d1d9] font-mono">{stats.avgCTR.toFixed(1)}%</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#161b22] border border-[#30363d] rounded-lg p-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e7681]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, creators, platforms..."
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-md pl-10 pr-4 py-2 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#3fb950] focus:ring-1 focus:ring-[#3fb950]/30"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-[#8b949e] text-sm whitespace-nowrap">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#3fb950]"
          >
            <option value="date">Date Created</option>
            <option value="mrr">MRR (High to Low)</option>
            <option value="views">Views (High to Low)</option>
            <option value="roi">Ad Value (High to Low)</option>
          </select>
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-lg border-dashed">
          <div className="text-[#6e7681] mb-2">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium text-[#8b949e]">No projects found</p>
          </div>
          <p className="text-sm text-[#6e7681]">
            {searchQuery ? 'Try adjusting your search terms' : 'Add your first content calculation to see it here'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSorted.map((project) => (
            <ProjectCard key={project.id} project={project} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}