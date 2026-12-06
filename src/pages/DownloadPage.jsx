import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Download, ShieldCheck, Sparkles, Play } from '../icons'

const SOURCES = [
  { name: 'DramaBox', note: 'VIP Bypass supported · Full HD' },
  { name: 'ReelShort', note: 'No watermark · MP4 direct' },
  { name: 'Douyin (抖音)', note: 'Original quality · 无水印' },
  { name: 'Kuaishou (快手)', note: 'MP4 / WEBM export' },
  { name: 'TikTok', note: 'No watermark · Audio extraction' },
  { name: 'Facebook', note: 'Public videos · Reels' },
  { name: 'YouTube', note: 'Up to 4K · Audio / Video / Subtitle' },
  { name: 'Instagram', note: 'Reels · Stories · Posts' },
]

const FEATURES = [
  { icon: <Download className="w-5 h-5" />, title: 'Multi-Source Downloader', desc: 'គាំទ្រ DramaBox, ReelShort, Douyin, Kuaishou, TikTok, Facebook, YouTube, Instagram — គ្មាន watermark។', tone: 'emerald' },
  { icon: <Sparkles className="w-5 h-5" />, title: 'Smart Quality Selector', desc: 'ដោយស្វ័យប្រវត្តិរកកម្រិតច្បាស់ខ្ពស់បំផុតដែលមាន (Full HD / 4K) សម្រាប់ source នីមួយៗ។', tone: 'cyan' },
  { icon: <ShieldCheck className="w-5 h-5" />, title: 'Cookie / VIP Bypass', desc: 'បញ្ចូល VIP cookie សម្រាប់ DramaBox និង ReelShort ដើម្បីទាញយកវីដេអូ Premium។', tone: 'fuchsia' },
  { icon: <Play className="w-5 h-5" />, title: 'Batch Queue', desc: 'បញ្ចូល URL ច្រើនក្នុងពេលតែមួយ និងទាញយកដោយ batch ដោយស្វ័យប្រវត្តិ។', tone: 'amber' },
]

export default function DownloadPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Download className="w-5 h-5" />}
        title="ទាញយកវីដេអូ"
        subtitle="Multi-Source Video Downloader · No Watermark"
        tone="emerald"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <div className="bg-white border border-slate-200 p-4 md:p-5 rounded-2xl shadow-sm space-y-3">
        <h3 className="font-black text-sm text-slate-900">បញ្ចូល URL វីដេអូដើម្បីទាញយក</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            placeholder="https://dramabox.com/... ឬ https://tiktok.com/..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 text-sm"
          />
          <CTAButton tone="emerald"><Download className="w-4 h-4" /> ទាញយក</CTAButton>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
          {SOURCES.map(s => (
            <div key={s.name} className="border border-slate-200 rounded-xl px-3 py-2 bg-slate-50/60">
              <p className="font-bold text-xs text-slate-900">{s.name}</p>
              <p className="text-[10px] text-slate-500">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
