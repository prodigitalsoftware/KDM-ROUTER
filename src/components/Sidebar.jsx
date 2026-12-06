import { Terminal, Trash2 } from '../icons'

export default function Sidebar({ logs, onClearTemp }) {
  return (
    <div className="space-y-4 md:space-y-6">
      {/* System Logs */}
      <div className="bg-white border border-[#141414] rounded-2xl overflow-hidden flex flex-col h-[200px] md:h-[400px] shadow-xl">
        <div className="bg-[#141414] p-3 md:p-4 flex items-center gap-2">
          <Terminal className="text-[#E4E3E0] w-3 h-3 md:w-4 md:h-4" />
          <span className="text-[#E4E3E0] text-[10px] md:text-xs font-mono uppercase tracking-widest">System Logs</span>
        </div>
        <div className="flex-1 p-3 md:p-4 font-mono text-[9px] md:text-[11px] overflow-y-auto space-y-1 bg-[#1a1a1a] text-emerald-400 selection:bg-emerald-400 selection:text-[#1a1a1a]">
          {logs.length === 0 ? (
            <div className="opacity-80 hover:opacity-100 transition-opacity">[--:--:--] Connected to server</div>
          ) : (
            logs.map((line, i) => (
              <div key={i} className="opacity-80 hover:opacity-100 transition-opacity">[{line.time}] {line.msg}</div>
            ))
          )}
        </div>
      </div>

      {/* Clear temp */}
      <div className="bg-white border border-[#141414] p-4 md:p-6 rounded-2xl shadow-xl">
        <button
          onClick={onClearTemp}
          className="w-full py-2.5 md:py-3 border rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 border-rose-500/20"
        >
          <Trash2 className="w-3 h-3" />
          Clear Server Temp Files
        </button>
      </div>
    </div>
  )
}
