import { Eye, Phone, Globe } from '../icons'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#141414]/15 bg-white/50 backdrop-blur-sm py-4 md:py-5 text-xs font-bold text-[#141414]/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-3">
          <div className="order-3 lg:order-1 flex items-center justify-center lg:justify-start shrink-0">
            <span className="opacity-60 whitespace-nowrap text-[11px] sm:text-xs">
              © 2026 <a href="https://hangkhmer.com" target="_blank" rel="noreferrer" className="hover:underline text-[#141414] font-black">hangkhmer.com</a>. All rights reserved.
            </span>
          </div>
          <div className="order-1 lg:order-2 flex items-center justify-center gap-2 shrink-0 flex-nowrap">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono shadow-xs border border-slate-700/60 whitespace-nowrap shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Eye className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
              <span className="font-extrabold text-slate-100 tracking-wide">14,807</span>
              <span className="text-[10px] text-slate-400 font-sans font-medium">Visitors</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono shadow-xs border border-slate-700/60 whitespace-nowrap shrink-0 transition-transform hover:scale-105 cursor-default select-none" title="WordPress 7.1.3">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
              </span>
              <svg className="h-3.5 w-3.5 fill-sky-400 shrink-0" viewBox="0 0 24 24">
                <path d="M12.158 12.786l-2.698 7.85c.806.236 1.657.364 2.54.364 1.093 0 2.13-.198 3.093-.559zm-5.748.536l3.208-9.296C8.528 4.26 7.42 4.417 6.368 4.492c-.104.743-.16 1.503-.16 2.277 0 2.25.474 4.39 1.319 6.33zm11.182-3.136c0-1.637-.588-2.775-1.092-3.659-.672-1.12-1.304-2.072-1.304-3.192 0-1.246.944-2.408 2.268-2.408.056 0 .111.004.166.007C16.033 2.378 14.1 2 12 2c-3.766 0-7.07 2.05-8.834 5.097.352-.012.684-.02.977-.02 1.488 0 3.794.183 3.794.183.768.045.856 1.17.091 1.258 0 0-.773.09-1.632.134l5.19 15.44 3.118-10.407-.743-2.483c-.64-.045-1.248-.134-1.248-.134-.765-.088-.677-1.213.091-1.258 0 0 2.348-.183 3.794-.183.333 0 .706.01 1.085.025C17.388 8.163 17.592 9.144 17.592 10.186zm1.748 1.424c.058-.456.09-.924.09-1.424 0-1.24-.236-2.628-.94-4.382l3.414 9.873c.47-1.265.73-2.636.73-4.067zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
              </svg>
              <span className="font-extrabold text-slate-100 tracking-wide">WordPress</span>
              <span className="text-[10px] text-sky-400 font-semibold px-1.5 py-0.5 rounded bg-sky-950/70 border border-sky-800/40">7.1.3</span>
            </div>
          </div>
          <div className="order-2 lg:order-3 flex flex-wrap items-center justify-center lg:justify-end gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-[11px] xl:text-xs">
            <a href="https://t.me/hang_khmer" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-indigo-600 shrink-0 whitespace-nowrap"><span className="h-1.5 w-1.5 rounded-full bg-sky-400"></span>Telegram Channel</a>
            <a href="https://t.me/nysina" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-indigo-600 shrink-0 whitespace-nowrap"><span className="h-1.5 w-1.5 rounded-full bg-sky-500"></span>Telegram Owner</a>
            <a href="tel:087343456" className="flex items-center gap-1.5 transition-colors hover:text-emerald-600 shrink-0 whitespace-nowrap">
              <Phone className="h-3.5 w-3.5 opacity-60" />
              087 343 456
            </a>
            <a href="mailto:nv.nysina@gmail.com" className="flex items-center gap-1.5 transition-colors hover:text-rose-600 shrink-0 whitespace-nowrap"><span className="lowercase font-medium">nv.nysina@gmail.com</span></a>
            <a href="https://hangkhmer.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-sky-600 shrink-0 whitespace-nowrap">
              <Globe className="h-3.5 w-3.5 opacity-60" />
              hangkhmer.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
