import { NavLink } from 'react-router-dom'
import { FilePlay, Languages, ShieldCheck, Music, Terminal, Megaphone, Palette, Folder, Download, Info, Settings } from '../icons'

const TABS = [
  { to: '/',          label: 'បម្លែងវីដេអូ',     Icon: FilePlay,     iconColor: 'text-white' },
  { to: '/story',     label: 'សម្រាយរឿងភាគ',     Icon: Languages,    iconColor: 'text-cyan-600' },
  { to: '/meta',      label: 'Meta Editor',       Icon: ShieldCheck,  iconColor: 'text-fuchsia-600' },
  { to: '/lyrics',    label: 'និពន្ធបទចម្រៀង',    Icon: Music,        iconColor: 'text-pink-600' },
  { to: '/prompt',    label: 'Prompt',            Icon: Terminal,     iconColor: 'text-indigo-600' },
  { to: '/ads',       label: 'Ads Generator',     Icon: Megaphone,    iconColor: 'text-orange-600' },
  { to: '/banner',    label: 'Banner Studio',     Icon: Palette,      iconColor: 'text-fuchsia-600' },
  { to: '/files',     label: 'គ្រប់គ្រងឯកសារ',     Icon: Folder,       iconColor: 'text-amber-600' },
  { to: '/download',  label: 'ទាញយក',            Icon: Download,     iconColor: 'text-emerald-600' },
]

export default function Header({ onOpenAbout, onOpenLogin }) {
  return (
    <header className="border-b border-amber-200/70 p-3 md:p-4 flex flex-col sm:flex-row justify-between items-center gap-3 md:gap-4 bg-amber-50/90 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center overflow-hidden bg-white shadow-sm border border-slate-200/60">
          <img alt="W-Media" className="h-full w-full object-contain p-0.5" src="/logo.png" />
        </div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tighter italic font-serif text-slate-900">W-MEDIA</h1>
      </div>

      <nav className="no-scrollbar flex overflow-x-auto select-none cursor-grab active:cursor-grabbing bg-white/95 px-2.5 py-1.5 rounded-full border border-slate-300 shadow-sm w-full sm:w-auto touch-pan-x">
        <div className="flex w-max items-center gap-1">
          {TABS.map(t => {
            const Icon = t.Icon
            return (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.to === '/'}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-700 text-white shadow-md shadow-indigo-700/30 scale-[1.02]'
                      : 'text-slate-800 hover:text-black hover:bg-slate-200/70'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : t.iconColor}`} />
                    {t.label}
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>

      <div className="flex w-full items-center gap-2 sm:w-auto overflow-x-auto md:overflow-visible no-scrollbar">
        <button
          type="button"
          onClick={onOpenAbout}
          className="shrink-0 whitespace-nowrap flex min-w-0 flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-xs font-bold text-slate-800 transition-all hover:bg-white hover:text-black hover:shadow-md"
        >
          <Info className="h-4 w-4 shrink-0 text-slate-700" />
          <span className="truncate">អំពី</span>
        </button>
        <button
          type="button"
          onClick={onOpenLogin}
          className="flex w-full min-w-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/90 px-3 py-2 text-xs font-bold text-slate-800 transition-all hover:bg-white hover:text-black hover:shadow-md sm:w-auto"
        >
          <span className="max-w-[180px] truncate sm:max-w-[120px] font-bold text-slate-800">Login</span>
          <Settings className="h-4 w-4 shrink-0 text-slate-700" />
        </button>
      </div>
    </header>
  )
}
