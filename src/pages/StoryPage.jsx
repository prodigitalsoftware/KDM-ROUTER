import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Languages, BookOpen, Sparkles, Play, Download } from '../icons'

const FEATURES = [
  { icon: <BookOpen className="w-5 h-5" />, title: 'សម្រាយភាគតូច → ភាគវែង', desc: 'បញ្ចូល DramaBox / ReelShort ភាគខ្លីច្រើន និងបង្កើតជារឿងភាគវែងជាស្វ័យប្រវត្តិ ដោយរៀបរាន់តាមលំដាប់ Episode។', tone: 'cyan' },
  { icon: <Sparkles className="w-5 h-5" />, title: 'AI Synopsis Generator', desc: 'សរសេរសង្ខេបរឿង និងចំណងជើងភាគ ដោយស្វ័យប្រវត្តិពី subtitle ដើម។', tone: 'fuchsia' },
  { icon: <Play className="w-5 h-5" />, title: 'Smart Episode Splitter', desc: 'ចែករឿងវែងជា ៣០ / ៦០ / ៩០ វិនាទីសម្រាប់ TikTok, Reels, Shorts ដោយកាត់តតាមចំណុចកំបូលរឿង។', tone: 'pink' },
  { icon: <Download className="w-5 h-5" />, title: 'Batch Export', desc: 'បម្លែងចេញជា MP4 / MKV / WEBM ពហុឯកសារក្នុងមួយ Click ដោយរក្សាគុណភាព Full HD។', tone: 'emerald' },
]

export default function StoryPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Languages className="w-5 h-5" />}
        title="សម្រាយរឿងភាគ"
        subtitle="Movie Storytelling Engine · DramaBox / ReelShort / Douyin → Long-form Drama"
        tone="cyan"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 md:p-5 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-700">
        <div className="text-[#E4E3E0]">
          <p className="font-bold text-sm md:text-base">រួចរាល់សម្រាយរឿងភាគ?</p>
          <p className="text-[11px] opacity-60">បញ្ចូលវីដេអូភាគខ្លីច្រើន និងចាប់ផ្តើមដំណើរការស្វ័យប្រវត្តិ។</p>
        </div>
        <CTAButton tone="cyan"><Play className="w-4 h-4" /> ចាប់ផ្តើមសម្រាយរឿង</CTAButton>
      </div>
    </PageShell>
  )
}
