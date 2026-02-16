'use client';

import { useState } from 'react';
import { Trash2, TrendingUp, DollarSign, Users, Clock } from 'lucide-react';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

interface Scenario {
  id: string;
  title: string;
  views: number;
  ctr: number;
  trialConversion: number;
  price: number;
  contentCost: number;
  mrr: number;
  adSpendEquivalent: number;
  breakEvenMonths: number;
  createdAt: string;
}

interface ScenarioCardProps {
  scenario: Scenario;
  onDelete: (id: string) => void;
}

export function ScenarioCard({ scenario, onDelete }: ScenarioCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(scenario.id);
    }, 300);
  };

  return (
    <div
      className={cn(
        'group relative bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-2xl p-6 transition-all duration-300',
        'hover:bg-white/10 hover:border-emerald-500/30',
        isDeleting && 'opacity-0 scale-95'
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white/95 mb-1">{scenario.title}</h3>
          <p className="text-sm text-white/50">{new Date(scenario.createdAt).toLocaleDateString()}</p>
        </div>
        <button
          onClick={handleDelete}
          className="p-2 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          aria-label="Delete scenario"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-white/70">{formatNumber(scenario.views)} views</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-white/70">{scenario.ctr}% CTR</span>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <div className="flex justify-between items-center">
          <span className="text-sm text-white/60">Monthly Recurring Revenue</span>
          <span className="text-lg font-bold text-emerald-400">{formatCurrency(scenario.mrr)}/mo</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-white/60">Ad Spend Equivalent</span>
          <span className="text-sm font-medium text-white/90">{formatCurrency(scenario.adSpendEquivalent)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-white/60">Break-even Timeline</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-white/50" />
            <span className="text-sm font-medium text-white/90">{formatNumber(scenario.breakEvenMonths)} months</span>
          </div>
        </div>
      </div>
    </div>
  );
}
