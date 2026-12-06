import { X } from '../icons'

export function GenericModal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-black/5 p-2 text-gray-500 transition-colors hover:bg-black/10">
          <X className="h-5 w-5" />
        </button>
        <div className="p-8 text-slate-700 max-h-[80vh] overflow-y-auto">
          {title && <h2 className="text-xl font-black text-slate-900 mb-3">{title}</h2>}
          {children}
        </div>
      </div>
    </div>
  )
}

export function AboutModal({ onClose }) {
  return (
    <GenericModal title="អំពី W-Media" onClose={onClose}>
      <p className="text-sm text-slate-600 leading-relaxed mb-3">
        <strong>W-Media (WMedia / WDrama)</strong> គឺជាកម្មវិធីសម្រាយនិងបកប្រែរឿង, កែប្រែវីដេអូ, Prompt វីដេអូ, Ads Generator, និពន្ធបទចម្រៀង (Lyrics), Meta Editor (Audio and Video Cleanser), Banner Studio និងទាញយកវីដេអូ ឈានមុខគេ ដែលផ្តល់ជូនអ្នកនូវបទពិសោធន៍កម្សាន្តគ្មានដែនកំណត់។
      </p>
      <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
        <li>🎬 សម្រាយរឿង (Movie Storytelling Engine)</li>
        <li>🎙️ AI Dubbing ភាសាខ្មែរ</li>
        <li>🎵 និពន្ធទំនុកច្រៀង AI</li>
        <li>🎨 Banner Studio 3D</li>
        <li>🛡️ Meta Cleanser ការពារ Copyright</li>
        <li>⬇️ ទាញយកវីដេអូពី DramaBox, ReelShort, Douyin, TikTok, Facebook, YouTube</li>
      </ul>
    </GenericModal>
  )
}

export function LoginModal({ onClose }) {
  return (
    <GenericModal title="Login" onClose={onClose}>
      <p className="text-sm text-slate-600 mb-4">ចូលប្រើប្រាស់ W-Media Pro ដើម្បីប្រើប្រាស់ 24/7។</p>
      <div className="space-y-3">
        <input type="text" placeholder="Username / Email" className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-600 text-sm" />
        <input type="password" placeholder="Password" className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-600 text-sm" />
        <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm">ចូលប្រើ</button>
      </div>
    </GenericModal>
  )
}

export function GuideModal({ onClose }) {
  const faqs = [
    {
      q: 'តើ W-Media គឺជាកម្មវិធីអ្វី?',
      a: 'W-Media គឺជាកម្មវិធីសម្រាយរឿង, បញ្ចូលសំឡេងខ្មែរ, និពន្ធទំនុកច្រៀង AI, រចនាផ្ទាំងបដា Banner Studio 3D, Meta Cleanser និងទាញយកវីដេអូរឿងភាគខ្លី DramaBox, ReelShort, Douyin, TikTok ដោយឥតគិតថ្លៃ។',
    },
    {
      q: 'តើ W-Media គិតថ្លៃសេវាដែរឬទេ?',
      a: 'W-Media ផ្តល់ជូនការប្រើប្រាស់ដោយឥតគិតថ្លៃ (Free to Use) សម្រាប់អ្នកបង្កើតមាតិកានិងអ្នកកាត់តវីដេអូភាពយន្តទាំងអស់។',
    },
    {
      q: 'តើគាំទ្រការទាញយកវីដេអូពីណាខ្លះ?',
      a: 'គាំទ្រការទាញយកវីដេអូកម្រិតច្បាស់ Full HD ពី DramaBox, ReelShort, Douyin, Kuaishou, TikTok, Facebook, YouTube ដោយគ្មាន Watermark។',
    },
    {
      q: 'តើមុខងារ Meta Cleanser ជួយអ្វីខ្លះ?',
      a: 'Meta Cleanser ជួយលាងសម្អាត Metadata និងកម្ចាត់កូដសម្គាល់វីដេអូ/សំឡេង ដើម្បីការពារការជាប់ Copyright ឬការបិទ reach លើបណ្តាញសង្គម Facebook, TikTok, YouTube។',
    },
  ]
  return (
    <GenericModal title="ការណែនាំ & FAQ" onClose={onClose}>
      <div className="space-y-3 text-sm text-slate-700">
        {faqs.map((f, i) => (
          <div key={i}>
            <p className="font-bold text-slate-900">{f.q}</p>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </GenericModal>
  )
}

export function ComingSoonModal({ label, onClose }) {
  return (
    <GenericModal title={label} onClose={onClose}>
      <p className="text-sm text-slate-600 leading-relaxed">
        មុខងារនេះគឺជាផ្នែកមួយនៃ W-Media All-in-One AI Studio។ នៅក្នុងការបម្លែងពិតប្រាកដ ផ្នែកនេះនឹងត្រូវបង្ហាញ UI របស់ខ្លួន។ ការបម្លែងវីដេអូអាចប្រើបានភ្លាមៗនៅលើទំព័រនេះ។
      </p>
    </GenericModal>
  )
}
