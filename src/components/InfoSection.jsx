import { Sparkles, Crown, BookOpen, ChevronDown } from '../icons'

export default function InfoSection({ onOpenGuide }) {
  return (
    <section aria-label="W-Media Guide and Information" className="max-w-7xl mx-auto px-4 sm:px-6 py-3 my-3 text-slate-700">
      <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-white via-slate-50/90 to-indigo-50/50 p-4 sm:p-5 shadow-sm transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-[10px] font-black">
                <Sparkles className="w-3 h-3" />
                <span>W-Media (WMedia / WDrama) — All-in-One AI Studio</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                <Crown className="w-3 h-3" />
                <span>Free Trial 1h/ថ្ងៃ • Pro 24/7</span>
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">កម្មវិធីសម្រាយ និង បកប្រែរឿង ឈានមុខគេនៅកម្ពុជា</h2>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed max-w-4xl">
              <strong>W-Media</strong> (<a href="https://w-media.site/" className="text-indigo-600 hover:underline font-bold">w-media.site</a>) គឺជាកម្មវិធីសម្រាយនិងបកប្រែរឿង, កែប្រែវីដេអូ, Prompt វីដេអូ, Ads Generator, និពន្ធបទចម្រៀង (Lyrics), Meta Editor (Audio and Video Cleanser), Banner Studio, ទាញយកវីដេអូ (ដោនឡូត-Download) និង Content Creators លើ Facebook, TikTok, YouTube ឱ្យធ្វើការបានលឿនជាងមុន ៩០ ដង។
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {['🎬 សម្រាយរឿង', '🎙️ AI Dubbing', '🎵 និពន្ធចម្រៀង', '⬇️ ទាញយកវីដេអូ', '🎨 Banner 3D', '🛡️ Meta Cleanser'].map(tag => (
                <span key={tag} className="rounded-lg bg-white/90 border border-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-600">{tag}</span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGuide}
            className="self-start lg:self-center px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs flex items-center gap-2 shadow-sm shadow-indigo-500/20 transition-all cursor-pointer active:scale-95 shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>អានការណែនាំ &amp; FAQ (របៀបប្រើ)</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
