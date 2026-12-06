import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Music, Sparkles, BookOpen, Play } from '../icons'

const FEATURES = [
  { icon: <Sparkles className="w-5 h-5" />, title: 'AI Lyrics Composer', desc: 'និពន្ធបទចម្រៀងភាសាខ្មែរពី keyword / theme / mood — Pop, Ballad, Rap, OST, EDM។', tone: 'pink' },
  { icon: <BookOpen className="w-5 h-5" />, title: 'Rhyme & Meter Engine', desc: 'រក្សាទំនុកច្រៀងតាមច្បាប់កំណាព្យខ្មែរ និងព្យាង្គស្ទើរស្នឹងដោយស្វ័យប្រវត្តិ។', tone: 'fuchsia' },
  { icon: <Music className="w-5 h-5" />, title: 'Suno / Udio Export', desc: 'បម្លែងបទចម្រៀងទៅជា Prompt សម្រាប់ Suno AI, Udio, និង Mubert Studio។', tone: 'indigo' },
  { icon: <Play className="w-5 h-5" />, title: 'Vocal Demo Preview', desc: 'បង្កើត demo vocal ដោយ TTS ភាសាខ្មែរ មុនពេលផលិតជាស្រមៃ។', tone: 'cyan' },
]

export default function LyricsPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Music className="w-5 h-5" />}
        title="និពន្ធបទចម្រៀង"
        subtitle="AI Lyrics Writer · Khmer Rhyme & Meter Engine"
        tone="pink"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <CTAButton tone="pink"><Music className="w-4 h-4" /> ចាប់ផ្តើមនិពន្ធបទចម្រៀង</CTAButton>
    </PageShell>
  )
}
