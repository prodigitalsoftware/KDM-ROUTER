import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Megaphone, Sparkles, Palette, Play } from '../icons'

const FEATURES = [
  { icon: <Sparkles className="w-5 h-5" />, title: 'Multi-Platform Ad Variants', desc: 'បង្កើត ad creative variants សម្រាប់ Facebook, TikTok, YouTube, Instagram ក្នុងពេលតែមួយ — Square / Vertical / Story។', tone: 'orange' },
  { icon: <Palette className="w-5 h-5" />, title: 'Brand Kit Composer', desc: 'បញ្ចូល logo, brand color, typography និងបង្កើត ad set ដោយប្រើការរចនាត្រឹមត្រូវ។', tone: 'amber' },
  { icon: <Megaphone className="w-5 h-5" />, title: 'AI Copywriter (Khmer)', desc: 'សរសេរចំណងជើង និង ad copy ភាសាខ្មែរសម្រាប់ទីផ្សារក្នុងស្រុក។', tone: 'pink' },
  { icon: <Play className="w-5 h-5" />, title: 'Hook Generator', desc: 'បង្កើត video hooks ៣ វិនាទីដំបូងសម្រាប់ retention ខ្ពស់បំផុត។', tone: 'indigo' },
]

export default function AdsPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Megaphone className="w-5 h-5" />}
        title="Ads Generator"
        subtitle="Multi-Platform Ad Creative Studio · Khmer AI Copywriter"
        tone="orange"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <CTAButton tone="orange"><Megaphone className="w-4 h-4" /> បង្កើត Advertisement</CTAButton>
    </PageShell>
  )
}
