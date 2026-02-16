'use client'

import { useState, useEffect } from 'react'
import { Calculator, Save, TrendingUp, DollarSign, Clock } from 'lucide-react'

interface CalculatorPanelProps {
  onSave: (project: any) => void
}

export function CalculatorPanel({ onSave }: CalculatorPanelProps) {
  const [formData, setFormData] = useState({
    title: '',
    creatorName: '',
    platform: 'YouTube',
    views: '',
    ctr: '',
    trialConversion: '',
    price: '',
    productionCost: '500',
  })
  
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [calculated, setCalculated] = useState({
    mrr: 0,
    adSpend: 0,
    breakEven: 0,
  })

  useEffect(() => {
    const views = parseFloat(formData.views) || 0
    const ctr = parseFloat(formData.ctr) || 0
    const conversion = parseFloat(formData.trialConversion) || 0
    const price = parseFloat(formData.price) || 0
    const cost = parseFloat(formData.productionCost) || 0

    const clicks = views * (ctr / 100)
    const trials = clicks * (conversion / 100)
    const mrr = trials * price
    const adSpend = mrr * 3
    const breakEven = mrr > 0 ? cost / mrr : Infinity

    setCalculated({
      mrr,
      adSpend,
      breakEven,
    })
  }, [formData])

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.creatorName.trim()) newErrors.creatorName = 'Creator name is required'
    if (!formData.views || parseFloat(formData.views) <= 0) newErrors.views = 'Views must be greater than 0'
    if (!formData.ctr || parseFloat(formData.ctr) < 0 || parseFloat(formData.ctr) > 100) newErrors.ctr = 'CTR must be between 0 and 100'
    if (!formData.trialConversion || parseFloat(formData.trialConversion) < 0 || parseFloat(formData.trialConversion) > 100) newErrors.trialConversion = 'Conversion must be between 0 and 100'
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Price must be greater than 0'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const newProject = {
      id: Date.now().toString(),
      ...formData,
      views: parseFloat(formData.views),
      ctr: parseFloat(formData.ctr),
      trialConversion: parseFloat(formData.trialConversion),
      price: parseFloat(formData.price),
      productionCost: parseFloat(formData.productionCost),
      createdAt: new Date().toISOString(),
      calculatedMRR: calculated.mrr,
      calculatedAdSpendEquivalent: calculated.adSpend,
      breakEvenMonths: calculated.breakEven,
    }

    onSave(newProject)
    
    setFormData({
      title: '',
      creatorName: '',
      platform: 'YouTube',
      views: '',
      ctr: '',
      trialConversion: '',
      price: '',
      productionCost: '500',
    })
  }

  const inputClass = (field: string) => `
    w-full bg-[#0d1117] border rounded-md px-3 py-2 text-[#c9d1d9] text-sm
    focus:outline-none focus:border-[#3fb950] focus:ring-1 focus:ring-[#3fb950]/30
    transition-all
    ${errors[field] ? 'border-[#e5484d]' : 'border-[#30363d]'}
  `

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#c9d1d9] mb-4 tracking-tight">
          <span className="typewriter inline-block">Low Views. High Revenue.</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto leading-relaxed">
          Calculate how targeted content with just 100 views can generate $12,000/month in SaaS revenue.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-lg font-semibold text-[#c9d1d9]">Content Metrics</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#8b949e] mb-1.5">Content Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={inputClass('title')}
                placeholder="e.g., Advanced API Tutorial"
              />
              {errors.title && <p className="text-[#e5484d] text-xs mt-1">{errors.title}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">Creator Name</label>
                <input
                  type="text"
                  value={formData.creatorName}
                  onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
                  className={inputClass('creatorName')}
                  placeholder="e.g., Sarah Chen"
                />
                {errors.creatorName && <p className="text-[#e5484d] text-xs mt-1">{errors.creatorName}</p>}
              </div>
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className={inputClass('platform')}
                >
                  <option value="YouTube">YouTube</option>
                  <option value="Blog">Blog</option>
                  <option value="Twitter/X">Twitter/X</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="TikTok">TikTok</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">Views</label>
                <input
                  type="number"
                  value={formData.views}
                  onChange={(e) => setFormData({ ...formData, views: e.target.value })}
                  className={inputClass('views')}
                  placeholder="e.g., 150"
                  min="0"
                />
                {errors.views && <p className="text-[#e5484d] text-xs mt-1">{errors.views}</p>}
              </div>
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">CTR (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.ctr}
                  onChange={(e) => setFormData({ ...formData, ctr: e.target.value })}
                  className={inputClass('ctr')}
                  placeholder="e.g., 8.5"
                  min="0"
                  max="100"
                />
                {errors.ctr && <p className="text-[#e5484d] text-xs mt-1">{errors.ctr}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">Trial Conversion (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.trialConversion}
                  onChange={(e) => setFormData({ ...formData, trialConversion: e.target.value })}
                  className={inputClass('trialConversion')}
                  placeholder="e.g., 15"
                  min="0"
                  max="100"
                />
                {errors.trialConversion && <p className="text-[#e5484d] text-xs mt-1">{errors.trialConversion}</p>}
              </div>
              <div>
                <label className="block text-sm text-[#8b949e] mb-1.5">Monthly Price ($)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className={inputClass('price')}
                  placeholder="e.g., 99"
                  min="0"
                />
                {errors.price && <p className="text-[#e5484d] text-xs mt-1">{errors.price}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#8b949e] mb-1.5">Production Cost ($)</label>
              <input
                type="number"
                value={formData.productionCost}
                onChange={(e) => setFormData({ ...formData, productionCost: e.target.value })}
                className={inputClass('productionCost')}
                placeholder="e.g., 500"
                min="0"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#238636] hover:bg-[#2ea043] text-white font-medium py-2.5 px-4 rounded-md border border-[#3fb950]/30 transition-colors flex items-center justify-center gap-2 mt-6"
            >
              <Save className="w-4 h-4" />
              Save Calculation
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-[#3fb950]" />
              <h2 className="text-lg font-semibold text-[#c9d1d9]">Real-time Projection</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-[#0d1117] rounded-lg p-6 border border-[#30363d]">
                <div className="text-[#8b949e] text-sm mb-2 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Monthly Recurring Revenue
                </div>
                <div className="text-4xl font-bold text-[#3fb950] font-mono">
                  ${calculated.mrr.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[#6e7681] text-xs mt-1">per month</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
                  <div className="text-[#8b949e] text-xs mb-1">Ad Spend Equivalent</div>
                  <div className="text-xl font-semibold text-[#c9d1d9] font-mono">
                    ${calculated.adSpend.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </div>
                  <div className="text-[#6e7681] text-xs mt-1">Value generated</div>
                </div>
                <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
                  <div className="text-[#8b949e] text-xs mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Break-even
                  </div>
                  <div className="text-xl font-semibold text-[#c9d1d9] font-mono">
                    {calculated.breakEven === Infinity ? '∞' : `${calculated.breakEven.toFixed(1)} mo`}
                  </div>
                  <div className="text-[#6e7681] text-xs mt-1">Time to ROI</div>
                </div>
              </div>

              <div className="bg-[#238636]/10 border border-[#3fb950]/30 rounded-lg p-4">
                <p className="text-[#3fb950] text-sm leading-relaxed">
                  <span className="font-semibold">Insight:</span> With {formData.views || 0} views and {formData.ctr || 0}% CTR, 
                  you're capturing {Math.round((parseFloat(formData.views) || 0) * (parseFloat(formData.ctr) || 0) / 100)} high-intent visitors. 
                  At {formData.trialConversion || 0}% conversion, that's {Math.round((parseFloat(formData.views) || 0) * (parseFloat(formData.ctr) || 0) / 100 * (parseFloat(formData.trialConversion) || 0) / 100)} new customers.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="text-sm font-semibold text-[#c9d1d9] mb-3">Why this works</h3>
            <ul className="space-y-2 text-sm text-[#8b949e]">
              <li className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-0.5">→</span>
                <span>High-intent traffic converts 10x better than cold ads</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-0.5">→</span>
                <span>Evergreen content compounds value over time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-0.5">→</span>
                <span>100 targeted views beats 10,000 random impressions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}