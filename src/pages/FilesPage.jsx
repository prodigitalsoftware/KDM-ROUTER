import PageShell, { PageHeader, FeatureCard, CTAButton } from '../components/PageShell'
import { Folder, Download, Trash2, FilePlay } from '../icons'

const FEATURES = [
  { icon: <Folder className="w-5 h-5" />, title: 'Cloud Storage', desc: 'រក្សាទុកឯកសារវីដេអូរបស់អ្នកលើ cloud រហូតដល់ 50GB (Pro) និង 1GB (Free)។', tone: 'amber' },
  { icon: <FilePlay className="w-5 h-5" />, title: 'Batch Manager', desc: 'រៀបចំ, ប្ដូរឈ្មោះ, និងបម្លែងឯកសារច្រើនក្នុងពេលតែមួយ។', tone: 'indigo' },
  { icon: <Download className="w-5 h-5" />, title: 'Auto-Sync', desc: 'ធានាថាឯកសារបម្លែងរួចរាល់ដោយស្វ័យប្រវត្តិទៅ download folder របស់អ្នក។', tone: 'emerald' },
  { icon: <Trash2 className="w-5 h-5" />, title: 'Temp Cleanup', desc: 'សម្អាត server temp files ដោយស្វ័យប្រវត្តិក្រោយបម្លែងរួច ដើម្បីបញ្ចេញទំហំ storage។', tone: 'pink' },
]

export default function FilesPage() {
  return (
    <PageShell>
      <PageHeader
        icon={<Folder className="w-5 h-5" />}
        title="គ្រប់គ្រងឯកសារ"
        subtitle="Cloud File Manager · Batch Convert & Auto-Sync"
        tone="amber"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
      </div>
      <CTAButton tone="amber"><Folder className="w-4 h-4" /> បើក File Manager</CTAButton>
    </PageShell>
  )
}
