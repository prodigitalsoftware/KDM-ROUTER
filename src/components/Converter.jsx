import { useState, useRef } from 'react'
import {
  FilePlay, Plus, Layers, Scissors, ShieldCheck, BookOpen,
  Palette, ChevronDown, Volume2, Play, Heart, Type, EyeOff,
  Settings, Maximize, Monitor, LoaderCircle,
} from '../icons'

function Toggle({ color = 'indigo' }) {
  const [on, setOn] = useState(false)
  const colorClass = {
    indigo: 'peer-checked:bg-indigo-600',
    amber: 'peer-checked:bg-amber-500',
    emerald: 'peer-checked:bg-emerald-500',
  }[color]
  return (
    <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={on}
        onChange={() => setOn(v => !v)}
      />
      <div className={`w-12 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${colorClass} shadow-inner`} />
    </label>
  )
}

function MiniToggle() {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setOn(v => !v)}
      className={`text-[8px] md:text-[10px] uppercase tracking-widest font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded ${
        on ? 'bg-[#141414] text-white' : 'bg-[#141414]/5 text-[#141414]/40'
      }`}
    >
      {on ? 'បិទ' : 'បើក'}
    </button>
  )
}

function Slider({ label, min, max, step, defaultValue, suffix = '', icon = null }) {
  const [val, setVal] = useState(defaultValue)
  return (
    <div className="flex items-center gap-3 md:gap-4 h-8">
      <label className="w-16 md:w-20 text-[10px] md:text-xs font-bold opacity-60 shrink-0 flex items-center gap-1.5 md:gap-2">
        {icon}
        {label}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={e => setVal(Number(e.target.value))}
        className="flex-1 h-1 md:h-1.5 bg-[#141414]/10 rounded-lg appearance-none cursor-pointer accent-[#141414]"
      />
      <span className="w-8 md:w-10 text-center text-[9px] md:text-[10px] font-mono bg-[#141414]/5 px-1 md:px-1.5 py-0.5 rounded-md shrink-0">
        {val}{suffix}
      </span>
    </div>
  )
}

function CollapsiblePanel({ title, subtitle, badgeTone = 'amber', iconEl, children }) {
  const [open, setOpen] = useState(true)
  const badgeColor = {
    amber: 'border-amber-200/80 bg-amber-50 text-amber-800',
    sky: 'border-sky-200/80 bg-sky-50 text-sky-800',
  }[badgeTone]
  return (
    <div className={`bg-gradient-to-b from-white ${badgeTone === 'amber' ? 'via-amber-50/15' : 'via-sky-50/15'} to-white border ${badgeTone === 'amber' ? 'border-amber-200/80' : 'border-sky-200/80'} p-3 md:p-3.5 rounded-2xl shadow-lg space-y-3`}>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-3 border-b pb-2.5 text-left cursor-pointer"
      >
        <span className="flex items-center gap-2.5 md:gap-3 min-w-0">
          {iconEl}
          <div>
            <h3 className="font-black uppercase tracking-wider text-xs md:text-sm text-slate-900 truncate">{title}</h3>
            <p className="text-[10px] text-slate-400 font-medium">{subtitle}</p>
          </div>
        </span>
        <span className={`inline-flex items-center gap-1.5 rounded-full border ${badgeColor} px-3 py-1 text-[9px] md:text-[10px] font-black uppercase tracking-widest`}>
          {open ? 'បិទ' : 'បើក'}
          <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>
      {open && <div className="overflow-hidden">{children}</div>}
    </div>
  )
}

export default function Converter({ files, onAddFiles, onClearFiles, onStart, logs }) {
  const fileInputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (list) => {
    const arr = Array.from(list).filter(f => f.type.startsWith('video/'))
    onAddFiles(arr)
  }

  const fileCount = files.length
  const dzTitle = fileCount === 0 ? 'មិនទាន់មានវីដេអូទេ' : fileCount === 1 ? files[0].name : `${fileCount} វីដេអូត្រូវដំណើរការ`

  return (
    <div className="space-y-3 md:space-y-4">
      {/* Converter card */}
      <div className="bg-gradient-to-r from-white via-indigo-50/20 to-purple-50/20 border border-indigo-200/80 p-3 md:p-3.5 rounded-2xl shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900 flex flex-wrap items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                <FilePlay className="w-4 h-4" />
              </span>
              <span>Video Batch Converter</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">⚡ Max 4GB / Chunked</span>
            </h2>
            <p className="text-slate-500 text-xs">ជ្រើសរើសវីដេអូជាច្រើនដើម្បីដំណើរការជាមួយការកំណត់រួមតែមួយ។</p>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-500/25 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            បន្ថែមវីដេអូ
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="video/*"
            className="hidden"
            onChange={e => { handleFiles(e.target.files); e.target.value = '' }}
          />
        </div>

        {/* Dropzone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => {
            e.preventDefault()
            setDragOver(false)
            handleFiles(e.dataTransfer.files)
          }}
          className={`border-2 border-dashed rounded-2xl min-h-[112px] md:min-h-[128px] p-2.5 flex flex-col justify-center transition-all cursor-pointer ${
            dragOver
              ? 'border-indigo-500 bg-indigo-50/60'
              : 'border-indigo-200/80 bg-gradient-to-b from-indigo-50/30 via-white to-purple-50/20'
          }`}
        >
          <div className="h-auto py-2.5 md:py-3 flex flex-col items-center justify-center text-center group space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-indigo-500/5 border border-indigo-200/80 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <FilePlay className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{dzTitle}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Click or drag &amp; drop video files here</p>
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1.5">
                <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded-full">⚡ គាំទ្រទំហំដល់ 4GB/វីដេអូ</span>
                <span className="text-[10px] font-bold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-full">MP4 · MKV · MOV · WEBM</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">Auto Chunked Upload</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Merge Videos */}
      <div className="p-3 md:p-3.5 rounded-2xl border transition-all duration-300 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white border-slate-200 text-slate-800">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl transition-all shadow-xs shrink-0 bg-slate-100 text-slate-600">
            <Layers className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm md:text-base">បញ្ចូលវីដេអូទាំងអស់ជាតែមួយ (Merge Videos)</h3>
            <p className="text-xs leading-relaxed text-slate-500">បើកមុខងារនេះ ប្រសិនបើអ្នកចង់ភ្ជាប់វីដេអូច្រើនបញ្ចូលគ្នាជាវីដេអូតែមួយ តាមលំដាប់លេខរៀង #1, #2, #3...</p>
          </div>
        </div>
        <Toggle color="indigo" />
      </div>

      {/* Split Video */}
      <div className="p-3 md:p-3.5 rounded-2xl border transition-all duration-300 shadow-sm bg-white border-slate-200 text-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl transition-all shadow-xs shrink-0 bg-slate-100 text-slate-600">
              <Scissors className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm md:text-base">កាត់វីដេអូជាកង់ៗ (Split Video into Parts)</h3>
              <p className="text-xs leading-relaxed text-slate-500">បើកមុខងារនេះ ដើម្បីកាត់វីដេអូចែកជា ២ ឬ ៣ កង់ស្មើៗគ្នា (Equal Parts) ឬកាត់តាមប្រវែងវិនាទី (Segments for TikTok/Reels/Shorts)។</p>
            </div>
          </div>
          <Toggle color="amber" />
        </div>
      </div>

      {/* Anti-Copyright Suite */}
      <div className="p-3 md:p-3.5 rounded-2xl border transition-all duration-300 shadow-sm bg-white border-slate-200 text-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl transition-all shadow-xs shrink-0 bg-indigo-50 text-indigo-600 border border-indigo-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-xs sm:text-sm tracking-tight flex items-center gap-1.5">
                  <span>Anti-Copyright Suite</span>
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">ការពារ Copyright</span>
                </h3>
              </div>
              <p className="text-[11px] sm:text-xs leading-relaxed text-slate-500">បើកមុខងារនេះដើម្បីអនុវត្តរូបមន្តកាត់តបច្ចេកទេស (Flip, Crop 3%, Micro-Speed, Color Grade, Audio Pitch, និង Clean Metadata) ដោយស្វ័យប្រវត្តិតែ ១ ឃ្លីក។</p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <button
              type="button"
              className="px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shrink-0 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80"
              title="បើកមគ្គុទ្ទេសក៍កាត់ត & គំរូតវ៉ា Dispute Copyright"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
              <span>មគ្គុទ្ទេសក៍ &amp; គំរូតវ៉ា</span>
            </button>
            <Toggle color="emerald" />
          </div>
        </div>
      </div>

      {/* Two-column settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {/* Image settings */}
        <CollapsiblePanel
          title="ការកំណត់រូបភាព"
          subtitle="Color, brightness, contrast & visual effects"
          badgeTone="amber"
          iconEl={
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 text-white shadow-xs">
              <Palette className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
            </div>
          }
        >
          <div className="space-y-3 md:space-y-4">
            <div className="space-y-3 md:space-y-4">
              <Slider label="ពន្លឺ" min={-1} max={1} step={0.1} defaultValue={0} />
              <Slider label="កម្រិតពណ៌" min={0} max={2} step={0.1} defaultValue={1} />
              <Slider label="តិត្ថិភាព" min={0} max={3} step={0.1} defaultValue={1} />
              <Slider label="ហ្គាម៉ា" min={0.1} max={5} step={0.1} defaultValue={1} />
            </div>
            <div className="pt-2 md:pt-3 border-t border-[#141414]/10 space-y-1">
              <Slider label="កម្រិតសំឡេង" min={0} max={5} step={0.1} defaultValue={1} suffix="x" icon={<Volume2 className="w-3 h-3" />} />
              <p className="text-[8px] md:text-[9px] opacity-40 italic ml-16 md:ml-20">១.០ ជាធម្មតា។ ២.០ គឺទ្វេដង។</p>
            </div>
            <div className="space-y-1.5 md:space-y-2 pt-2 md:pt-3 border-t border-[#141414]/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Play className="w-3 h-3" />ល្បឿនស៊ុម (FPS)
                </label>
                <MiniToggle />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-2 md:pt-3 border-t border-[#141414]/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Heart className="w-3 h-3" />Social CTA buttons
                </label>
                <MiniToggle />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-2 md:pt-3 border-t border-[#141414]/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Type className="w-3 h-3" />Watermark
                </label>
                <MiniToggle />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-2 md:pt-3 border-t border-[#141414]/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Type className="w-3 h-3" />អត្ថបទរត់
                </label>
                <MiniToggle />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-2 md:pt-3 border-t border-[#141414]/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <EyeOff className="w-3 h-3" />ព្រាល Subtitle
                </label>
                <MiniToggle />
              </div>
            </div>
          </div>
        </CollapsiblePanel>

        {/* Hardware encoder */}
        <CollapsiblePanel
          title="ម៉ាស៊ីនដំណើរការ"
          subtitle="Hardware encoder, crop, flip & speed"
          badgeTone="sky"
          iconEl={
            <div className="p-2 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xs">
              <Settings className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
            </div>
          }
        >
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center gap-3 md:gap-4">
              <label className="w-16 md:w-20 text-[10px] md:text-xs font-bold opacity-60 shrink-0">កម្រិតអ៊ិនកូដ</label>
              <select
                defaultValue="medium"
                className="flex-1 bg-[#141414]/5 border-2 border-[#141414] p-1.5 md:p-2 rounded-xl focus:outline-none font-bold text-[10px] md:text-xs"
              >
                <option value="ultrafast">ultrafast</option>
                <option value="superfast">superfast</option>
                <option value="veryfast">veryfast</option>
                <option value="faster">faster</option>
                <option value="fast">fast</option>
                <option value="medium">medium</option>
                <option value="slow">slow</option>
                <option value="slower">slower</option>
                <option value="veryslow">veryslow</option>
              </select>
            </div>
            <div className="space-y-4 pt-2 md:pt-4">
              <div className="flex items-center gap-3 md:gap-4 h-8">
                <label className="w-16 md:w-20 text-[10px] md:text-xs font-bold opacity-60 shrink-0">ត្រឡប់រូបភាព</label>
                <button className="flex-1 py-1.5 md:py-2 rounded-xl border-2 font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-2 bg-white border-[#141414]/10 hover:border-[#141414]">
                  <Maximize className="w-3 h-3 md:w-4 md:h-4" />
                  ត្រឡប់ឆ្វេងស្តាំ
                </button>
              </div>
              <div className="flex items-center gap-3 md:gap-4 h-8">
                <label className="w-16 md:w-20 text-[10px] md:text-xs font-bold opacity-60 shrink-0">ល្បឿន</label>
                <div className="flex-1 relative">
                  <input
                    type="number"
                    placeholder="ល្បឿន (1.0)"
                    step="0.1"
                    min="0.5"
                    max="2.0"
                    defaultValue="1"
                    className="w-full bg-[#141414]/5 border-2 border-[#141414] p-1.5 md:p-2 rounded-xl focus:outline-none font-bold text-[10px] md:text-xs"
                  />
                  <span className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-[9px] md:text-[10px] opacity-40">គុណល្បឿន</span>
                </div>
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-3 md:pt-4 border-t border-[#141414]/10">
              <div className="flex items-center justify-between">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Scissors className="w-3 h-3" />កាត់វីដេអូ (Pixels)
                </label>
                <MiniToggle />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-3 md:pt-4 border-t border-[#141414]/10">
              <div className="flex items-center justify-between">
                <label className="text-[10px] md:text-xs font-bold opacity-60 flex items-center gap-1.5 md:gap-2">
                  <Monitor className="w-3 h-3" />ទំហំរូបភាព (ទាញ)
                </label>
                <MiniToggle />
              </div>
            </div>
          </div>
        </CollapsiblePanel>
      </div>

      {/* Action bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 md:p-5 rounded-[2rem] shadow-2xl shadow-slate-900/20 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-700 relative overflow-hidden group mt-4">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center">
            <LoaderCircle className="w-5 h-5 md:w-6 md:h-6 text-[#E4E3E0]" />
          </div>
          <div className="text-[#E4E3E0]">
            <p className="font-bold text-sm md:text-base flex items-center gap-2"><span>ត្រៀមដំណើរការ</span></p>
            <p className="text-[10px] md:text-xs opacity-60">{fileCount} ឯកសារបានជ្រើសរើស</p>
          </div>
        </div>
        <button
          disabled={fileCount === 0}
          onClick={onStart}
          className="relative w-full sm:w-auto bg-gradient-to-r from-emerald-400 to-emerald-500 text-slate-900 px-8 md:px-12 py-3.5 md:py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] md:text-sm hover:from-emerald-300 hover:to-emerald-400 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_0_25px_rgba(52,211,153,0.5)] border border-emerald-300/50 cursor-pointer"
        >
          ចាប់ផ្តើមបម្លែងបណ្តុំ
        </button>
      </div>
    </div>
  )
}
