'use client'

import { Trash2, Calendar, User, Eye } from 'lucide-react'
import { formatCurrency, formatNumber } from '@/lib/utils'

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

interface ProjectCardProps {
  project: Project
  onDelete: (id: string) => void
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[#8b949e] transition-colors group animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-[#c9d1d9] font-semibold text-lg mb-1">{project.title}</h3>
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <User className="w-4 h-4" />
            <span>{project.creatorName}</span>
            <span className="text-[#30363d]">•</span>
            <span className="bg-[#0d1117] px-2 py-0.5 rounded text-xs border border-[#30363d]">{project.platform}</span>
          </div>
        </div>
        <button
          onClick={() => onDelete(project.id)}
          className="text-[#8b949e] hover:text-[#e5484d] transition-colors p-1 opacity-0 group-hover:opacity-100"
          aria-label="Delete project"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-[#0d1117] rounded p-3 border border-[#30363d]">
          <div className="text-[#8b949e] text-xs mb-1 flex items-center gap-1">
            <Eye className="w-3 h-3" />
            Views
          </div>
          <div className="text-[#c9d1d9] font-mono font-medium">{formatNumber(project.views)}</div>
        </div>
        <div className="bg-[#0d1117] rounded p-3 border border-[#30363d]">
          <div className="text-[#8b949e] text-xs mb-1">CTR</div>
          <div className="text-[#c9d1d9] font-mono font-medium">{project.ctr}%</div>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#30363d]">
        <div className="flex justify-between items-center">
          <span className="text-[#8b949e] text-sm">Monthly MRR</span>
          <span className="text-[#3fb950] font-mono font-semibold">{formatCurrency(project.calculatedMRR)}/mo</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#8b949e] text-sm">Ad Spend Equivalent</span>
          <span className="text-[#c9d1d9] font-mono">{formatCurrency(project.calculatedAdSpendEquivalent)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#8b949e] text-sm">Break-even</span>
          <span className="text-[#c9d1d9] font-mono">
            {project.breakEvenMonths === Infinity ? '∞' : `${project.breakEvenMonths.toFixed(1)} months`}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#30363d] flex items-center gap-2 text-[#6e7681] text-xs">
        <Calendar className="w-3 h-3" />
        <span>{new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </div>
  )
}