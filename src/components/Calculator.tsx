'use client';

import { useState } from 'react';
import { CalculatorIcon, TrendingUp, DollarSign, Users, Clock, ArrowRight, Plus } from 'lucide-react';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

interface CalculatorProps {
  onSave: (data: {
    title: string;
    views: number;
    ctr: number;
    trialConversion: number;
    price: number;
    contentCost: number;
    mrr: number;
    adSpendEquivalent: number;
    breakEvenMonths: number;
  }) => void;
}

export function Calculator({ onSave }: CalculatorProps) {
  const [views, setViews] = useState('');
  const [ctr, setCtr] = useState('');
  const [trialConversion, setTrialConversion] = useState('');
  const [price, setPrice] = useState('');
  const [contentCost, setContentCost] = useState('');
  const [title, setTitle] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSaveForm, setShowSaveForm] = useState(false);

  const viewsNum = parseFloat(views) || 0;
  const ctrNum = parseFloat(ctr) || 0;
  const trialConvNum = parseFloat(trialConversion) || 0;
  const priceNum = parseFloat(price) || 0;
  const costNum = parseFloat(contentCost) || 0;

  const clicks = viewsNum * (ctrNum / 100);
  const customers = clicks * (trialConvNum / 100);
  const mrr = customers * priceNum;
  const adSpendEquivalent = clicks * 5; // $5 average CPC
  const breakEvenMonths = mrr > 0 ? costNum / mrr : 0;

  const validateInputs = () => {
    const newErrors: Record<string, string> = {};
    if (!viewsNum || viewsNum <= 0) newErrors.views = 'Enter valid view count';
    if (!ctrNum || ctrNum <= 0) newErrors.ctr = 'Enter valid CTR percentage';
    if (!trialConvNum || trialConvNum <= 0) newErrors.trialConversion = 'Enter valid conversion rate';
    if (!priceNum || priceNum <= 0) newErrors.price = 'Enter valid price';
    if (showSaveForm && !title.trim()) newErrors.title = 'Enter a title for this scenario';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateInputs()) return;
    
    onSave({
      title: title.trim() || `Scenario ${new Date().toLocaleDateString()}`,
      views: viewsNum,
      ctr: ctrNum,
      trialConversion: trialConvNum,
      price: priceNum,
      contentCost: costNum,
      mrr,
      adSpendEquivalent,
      breakEvenMonths,
    });

    setTitle('');
    setShowSaveForm(false);
  };

  const inputClass = (error?: string) =>
    cn(
      'w-full px-3 py-2 bg-white/5 border rounded-lg text-white placeholder:text-white/30 transition-all duration-200',
      'focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20',
      error ? 'border-red-400/50 focus:border-red-400/50 focus:ring-red-400/20' : 'border-white/10'
    );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white/95 flex items-center gap-2">
              <CalculatorIcon className="w-5 h-5 text-emerald-400" />
              Content Metrics
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Monthly Views</label>
                <input
                  type="number"
                  value={views}
                  onChange={(e) => setViews(e.target.value)}
                  placeholder="e.g., 150"
                  className={inputClass(errors.views)}
                />
                {errors.views && <p className="text-xs text-red-400">{errors.views}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">CTR (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={ctr}
                  onChange={(e) => setCtr(e.target.value)}
                  placeholder="e.g., 3.2"
                  className={inputClass(errors.ctr)}
                />
                {errors.ctr && <p className="text-xs text-red-400">{errors.ctr}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Trial Conversion (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={trialConversion}
                  onChange={(e) => setTrialConversion(e.target.value)}
                  placeholder="e.g., 15"
                  className={inputClass(errors.trialConversion)}
                />
                {errors.trialConversion && <p className="text-xs text-red-400">{errors.trialConversion}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Price ($/month)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g., 49"
                  className={inputClass(errors.price)}
                />
                {errors.price && <p className="text-xs text-red-400">{errors.price}</p>}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-white/70">Content Production Cost ($)</label>
                <input
                  type="number"
                  value={contentCost}
                  onChange={(e) => setContentCost(e.target.value)}
                  placeholder="e.g., 500 (optional)"
                  className={inputClass()}
                />
              </div>
            </div>
          </div>

          {showSaveForm && (
            <div className="space-y-2 animate-fade-in">
              <label className="text-sm font-medium text-white/70">Scenario Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., YouTube Tutorial - Stripe Setup"
                className={inputClass(errors.title)}
              />
              {errors.title && <p className="text-xs text-red-400">{errors.title}</p>}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setShowSaveForm(!showSaveForm)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/80 hover:bg-white/10 transition-colors font-medium"
            >
              {showSaveForm ? 'Cancel' : 'Save Scenario'}
            </button>
            {showSaveForm && (
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold rounded-lg shadow-lg shadow-emerald-500/25 transition-all duration-200 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Confirm Save
              </button>
            )}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-3xl p-6 lg:p-8">
          <h3 className="text-lg font-semibold text-white/95 mb-6">Revenue Projection</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-400/20 rounded-lg">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Monthly Recurring Revenue</p>
                  <p className="text-2xl font-bold text-emerald-400">{formatCurrency(mrr)}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white/60">Ad Spend Equivalent</span>
                </div>
                <p className="text-xl font-semibold text-white/95">{formatCurrency(adSpendEquivalent)}</p>
                <p className="text-xs text-white/40 mt-1">Per month value</p>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white/60">Break-even</span>
                </div>
                <p className="text-xl font-semibold text-white/95">
                  {breakEvenMonths > 0 ? `${formatNumber(breakEvenMonths)} months` : '—'}
                </p>
                <p className="text-xs text-white/40 mt-1">vs. content cost</p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Estimated Clicks</span>
                <span className="text-white/90 font-medium">{formatNumber(clicks)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">New Customers/Month</span>
                <span className="text-white/90 font-medium">{formatNumber(customers)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Annual Revenue Potential</span>
                <span className="text-emerald-400 font-medium">{formatCurrency(mrr * 12)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
