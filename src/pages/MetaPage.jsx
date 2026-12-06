import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { ShieldCheck, Trash2, Volume2, EyeOff } from '../icons'

const FEATURES = [
  { icon: <Trash2 className="w-5 h-5" />, title: 'Deep Metadata Cleanser', desc: 'លាងសម្អាត Metadata ទាំងអស់ (EXIF, ID3, MP4 atoms) ដើម្បីការពារការតាមដានកូដសម្គាល់វីដេអូ។', tone: 'fuchsia' },
  { icon: <Volume2 className="w-5 h-5" />, title: 'Audio Pitch & Spectral Shift', desc: 'ប្ដូរ pitch សំឡេង +1 / -1 semitone និង spectral shift ដោយមិនប៉ះពាល់ល្បឿន ដើម្បីការពារការជាប់ Copyright សំឡេង។', tone: 'pink' },
  { icon: <EyeOff className="w-5 h-5" />, title: 'Visual Fingerprint Randomizer', desc: 'អនុវត្ត Flip, Crop 3%, Micro-Speed ±2%, Color Grade និង Hash Randomization ដើម្បីបំបែកការស្គាល់វីដេអូដោយប្រព័ន្ធសង្គម។', tone: 'indigo' },
  { icon: <ShieldCheck className="w-5 h-5" />, title: 'Anti-Copyright Suite', desc: 'រូបមន្តកាត់តបច្ចេកទេសទាំងអស់ក្នុង ១ Click — ការពារ reach លើ Facebook, TikTok, YouTube។', tone: 'emerald' },
]

export default function MetaPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<ShieldCheck className="w-5 h-5" />}
        title="Meta Editor"
        subtitle="Audio & Video Cleanser · Anti-Copyright Protection"
        tone="fuchsia"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <div className="bg-white border border-slate-200 p-4 md:p-5 rounded-2xl shadow-sm space-y-2">
        <h3 className="font-black text-sm text-slate-900">មគ្គុទ្ទេសក៍កាត់ត & គំរូតវ៉ា Dispute Copyright</h3>
        <p className="text-xs leading-relaxed text-slate-500">ប្រសិនបើវីដេអូរបស់អ្នកត្រូវបានបិទ reach ឬជាប់ Copyright លើ Facebook / TikTok / YouTube សូមប្រើមុខងារ Meta Cleanser មុនពេលបង្ហោះ។ ប្រព័ន្ធនឹងលាងសម្អាតកូដសម្គាល់ទាំងអស់ស្វ័យប្រវត្តិ និងផ្តល់គំរូតវ៉ា Copyright Dispute សម្រាប់បញ្ជូនទៅកាន់ប្រព័ន្ធសង្គម។</p>
      </div>
      <CTAButton tone="fuchsia"><ShieldCheck className="w-4 h-4" /> ដំណើរការ Meta Cleanser</CTAButton>
    </PageShell>
  )
}
