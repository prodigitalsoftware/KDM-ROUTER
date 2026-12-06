// Reusable layout for feature pages (the 8 placeholder tabs).
import React from 'react'

export function PageHeader({ icon, title, subtitle, tone = 'indigo' }) {
  const tones = {
    indigo: 'from-indigo-500 to-purple-600 bg-indigo-50 border-indigo-200/80 text-indigo-700',
    cyan:   'from-cyan-500 to-sky-600 bg-cyan-50 border-cyan-200/80 text-cyan-700',
    fuchsia:'from-fuchsia-500 to-pink-600 bg-fuchsia-50 border-fuchsia-200/80 text-fuchsia-700',
    pink:   'from-pink-500 to-rose-600 bg-pink-50 border-pink-200/80 text-pink-700',
    orange: 'from-orange-500 to-amber-600 bg-orange-50 border-orange-200/80 text-orange-700',
    emerald:'from-emerald-500 to-teal-600 bg-emerald-50 border-emerald-200/80 text-emerald-700',
    amber:  'from-amber-500 to-yellow-600 bg-amber-50 border-amber-200/80 text-amber-700',
    sky:    'from-sky-500 to-indigo-600 bg-sky-50 border-sky-200/80 text-sky-700',
  }
  const t = tones[tone] || tones.indigo
  const [grad, badgeBg] = t.split(' bg-')
  return (
    <div className={`bg-gradient-to-r from-white via-white to-white border ${'bg-' + badgeBg} p-4 md:p-5 rounded-2xl shadow-lg space-y-2`}>
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-xl bg-gradient-to-br ${grad} text-white shadow-md`}>
          {icon}
        </div>
        <div className="space-y-0.5">
          <h2 className="text-lg md:text-xl font-black text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}

export function FeatureCard({ icon, title, desc, tone = 'slate' }) {
  const tones = {
    slate:   'bg-slate-100 text-slate-600',
    indigo:  'bg-indigo-50 text-indigo-600 border border-indigo-200',
    cyan:    'bg-cyan-50 text-cyan-600 border border-cyan-200',
    fuchsia: 'bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-200',
    pink:    'bg-pink-50 text-pink-600 border border-pink-200',
    orange:  'bg-orange-50 text-orange-600 border border-orange-200',
    emerald: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    amber:   'bg-amber-50 text-amber-600 border border-amber-200',
    sky:     'bg-sky-50 text-sky-600 border border-sky-200',
  }
  return (
    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex items-start gap-3">
      <div className={`p-2 rounded-xl shrink-0 ${tones[tone]}`}>
        {icon}
      </div>
      <div className="space-y-1 min-w-0">
        <h3 className="font-bold text-sm text-slate-900">{title}</h3>
        <p className="text-xs leading-relaxed text-slate-500">{desc}</p>
      </div>
    </div>
  )
}

export function CTAButton({ children, onClick, tone = 'indigo' }) {
  const tones = {
    indigo:  'from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/20',
    cyan:    'from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 shadow-cyan-500/20',
    fuchsia: 'from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 shadow-fuchsia-500/20',
    pink:    'from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 shadow-pink-500/20',
    orange:  'from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 shadow-orange-500/20',
    emerald: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-500/20',
  }
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl bg-gradient-to-r ${tones[tone]} text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer`}
    >
      {children}
    </button>
  )
}

export default function PageShell({ children }) {
  return (
    <div className="space-y-4 md:space-y-5">
      {children}
    </div>
  )
}
