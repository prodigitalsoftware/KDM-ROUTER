import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Terminal, Sparkles, FilePlay, Type } from '../icons'

const FEATURES = [
  { icon: <Sparkles className="w-5 h-5" />, title: 'Sora / Veo / Runway Prompts', desc: 'បង្កើត prompt សម្រាប់ Sora 2, Google Veo 3, Runway Gen-3 និង Kling AI ពីជនជាតិខ្មែរ → អង់គ្លេស។', tone: 'indigo' },
  { icon: <FilePlay className="w-5 h-5" />, title: 'Scene-to-Prompt', desc: 'បង្កើតវីដេអូ prompt ពីภាពនិងការពិពណ៌នាសាច់រឿង សម្រាប់ AI Video Generator។', tone: 'cyan' },
  { icon: <Type className="w-5 h-5" />, title: 'Style Presets', desc: 'ប្រើ presets សម្រាប់ style: Cinematic, Anime, Photorealistic, 3D Render, VHS Retro។', tone: 'fuchsia' },
  { icon: <Terminal className="w-5 h-5" />, title: 'Negative & Weight Tags', desc: 'បន្ថែម negative prompt និង weighting syntax (--w, --ar, --style) ដោយស្វ័យប្រវត្តិ។', tone: 'amber' },
]

export default function PromptPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Terminal className="w-5 h-5" />}
        title="Prompt Studio"
        subtitle="AI Video Prompt Generator · Sora / Veo / Runway / Kling"
        tone="indigo"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <CTAButton tone="indigo"><Terminal className="w-4 h-4" /> បង្កើត Prompt</CTAButton>
    </PageShell>
  )
}
