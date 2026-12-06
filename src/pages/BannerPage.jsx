import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Palette, Sparkles, Download, Monitor } from '../icons'

const FEATURES = [
  { icon: <Sparkles className="w-5 h-5" />, title: '3D Banner Engine', desc: 'បង្កើតផ្ទាំងបដា 3D cinematic សម្រាប់រឿងភាគ, ទូរទស្សន៍, និង ad campaign។', tone: 'fuchsia' },
  { icon: <Palette className="w-5 h-5" />, title: 'Template Library', desc: 'ជ្រើសរើសពី template ១០០+ សម្រាប់ការផ្សព្វផ្សាយរឿង, ការប្រកាស, និង cover video។', tone: 'pink' },
  { icon: <Monitor className="w-5 h-5" />, title: 'Multi-Aspect Export', desc: 'បម្លែងចេញជា 16:9, 9:16, 1:1, 4:5 — សម្រាប់ Facebook Cover, YouTube Banner, TikTok PFP។', tone: 'indigo' },
  { icon: <Download className="w-5 h-5" />, title: 'PNG / SVG / WebP / MP4', desc: 'បម្លែងចេញជា static ឬ animated banner ជាមួយនឹងការបញ្ចេញស្តង់ដារ។', tone: 'emerald' },
]

export default function BannerPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Palette className="w-5 h-5" />}
        title="Banner Studio"
        subtitle="3D Cinematic Banner Designer · Multi-Aspect Export"
        tone="fuchsia"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <CTAButton tone="fuchsia"><Palette className="w-4 h-4" /> បង្កើត Banner 3D</CTAButton>
    </PageShell>
  )
}
