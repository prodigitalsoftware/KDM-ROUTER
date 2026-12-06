import { Sparkles, X, ChevronRight } from '../icons'

const STEPS = [
  'មើលការណែនាំពីមុខងារ',
  'ចុច "ចាប់ផ្តើម" ដើម្បីប្រើប្រាស់',
  'ស្វែងយល់មុខងារទាំងអស់ដោយសេរី',
]

export default function WelcomeModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#E4E3E0] shadow-2xl">
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-black/5 p-2 text-gray-500 transition-colors hover:bg-black/10">
          <X className="h-5 w-5" />
        </button>
        <div className="relative min-h-[440px] sm:min-h-[460px] overflow-hidden">
          <div className="absolute inset-0 flex flex-col items-center p-8 text-center">
            <div className="mt-2 mb-6 flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-black/10">
              <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full bg-[#E4E3E0]">
                <Sparkles className="w-16 h-16 text-indigo-500" />
              </div>
            </div>
            <h2 className="mb-2 text-2xl font-black text-gray-900">សូមស្វាគមន៍មកកាន់ W-Media!</h2>
            <p className="text-sm font-medium text-gray-600 max-w-[320px] mb-4">កម្មវិធីកម្សាន្តដ៏សម្បូរបែប ដែលផ្តល់ជូននូវបទពិសោធន៍ថ្មីៗក្នុងការកាត់តនិងបង្កើតមាតិកាវីដេអូ។</p>
            <div className="w-full max-w-[320px] text-left">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">របៀបប្រើប្រាស់៖</h3>
              <ul className="space-y-2">
                {STEPS.map((s, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-700">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-[10px] font-bold mr-2 mt-0.5">{i + 1}</span>
                    <span className="leading-snug">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-black/5 bg-black/5 p-6">
          <div className="flex space-x-2">
            <div className="h-2 rounded-full transition-all duration-300 w-6 bg-indigo-600"></div>
            {Array.from({ length: 11 }).map((_, i) => (
              <div key={i} className="h-2 rounded-full transition-all duration-300 w-2 bg-gray-300"></div>
            ))}
          </div>
          <button onClick={onClose} className="flex h-10 items-center justify-center space-x-2 rounded-xl bg-indigo-600 px-5 font-bold text-white shadow-md shadow-indigo-600/20 transition-colors hover:bg-indigo-500">
            <span>បន្ទាប់</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
