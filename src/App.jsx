import { useState, useCallback } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Converter from './components/Converter'
import Sidebar from './components/Sidebar'
import InfoSection from './components/InfoSection'
import Footer from './components/Footer'
import WelcomeModal from './components/WelcomeModal'
import { AboutModal, LoginModal, GuideModal } from './components/Modals'
import StoryPage from './pages/StoryPage'
import MetaPage from './pages/MetaPage'
import LyricsPage from './pages/LyricsPage'
import PromptPage from './pages/PromptPage'
import AdsPage from './pages/AdsPage'
import BannerPage from './pages/BannerPage'
import FilesPage from './pages/FilesPage'
import DownloadPage from './pages/DownloadPage'

function nowStr() {
  const d = new Date()
  const pad = n => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

function ConverterLayout({ logs, log, files, setFiles, onStart, onClearTemp }) {
  return (
    <main className="max-w-7xl mx-auto p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
      <div className="lg:col-span-8 space-y-6">
        <Converter
          files={files}
          onAddFiles={arr => {
            if (arr.length === 0) return
            setFiles(prev => [...prev, ...arr])
            log(`Selected ${arr.length} file(s)`)
          }}
          onStart={onStart}
          logs={logs}
        />
      </div>
      <div className="lg:col-span-4">
        <Sidebar logs={logs} onClearTemp={onClearTemp} />
      </div>
    </main>
  )
}

function PageLayout({ children }) {
  return (
    <main className="max-w-7xl mx-auto p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
      <div className="lg:col-span-8">{children}</div>
      <div className="lg:col-span-4">
        <div className="sticky top-24 space-y-4">
          <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
            <h3 className="font-black text-sm text-slate-900 mb-2">ផ្នែកនេះកំពុងអភិវឌ្ឍ</h3>
            <p className="text-xs text-slate-500 leading-relaxed">UI សម្រាប់ផ្នែកនេះកំពុងត្រូវបានបង្កើតជាបណ្តោះអាសន្ន។ សម្រាប់ការប្រើប្រាស់ពិតប្រាកដ សូមទាក់ទងម្ចាស់តាមរយៈ Telegram ឬអ៊ីមែល។</p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const [files, setFiles] = useState([])
  const [logs, setLogs] = useState([])
  const [welcomeOpen, setWelcomeOpen] = useState(true)
  const [modal, setModal] = useState(null)

  const log = useCallback(msg => {
    setLogs(prev => [...prev, { time: nowStr(), msg }])
  }, [])

  const handleStart = () => {
    if (files.length === 0) return
    log(`▶ Starting batch conversion of ${files.length} file(s)`)
    files.forEach((f, i) => {
      setTimeout(() => log(`Processing: ${f.name} (${(f.size / 1024 / 1024).toFixed(1)} MB)`), i * 800)
    })
    setTimeout(() => log('✓ All tasks completed'), files.length * 800 + 200)
  }

  const handleClearTemp = () => log('🗑️  Server temp files cleared')

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
        <Header
          onOpenAbout={() => setModal('about')}
          onOpenLogin={() => setModal('login')}
        />

        <Routes>
          <Route path="/" element={
            <ConverterLayout
              logs={logs} log={log}
              files={files} setFiles={setFiles}
              onStart={handleStart} onClearTemp={handleClearTemp}
            />
          } />
          <Route path="/story"    element={<PageLayout><StoryPage /></PageLayout>} />
          <Route path="/meta"     element={<PageLayout><MetaPage /></PageLayout>} />
          <Route path="/lyrics"   element={<PageLayout><LyricsPage /></PageLayout>} />
          <Route path="/prompt"   element={<PageLayout><PromptPage /></PageLayout>} />
          <Route path="/ads"      element={<PageLayout><AdsPage /></PageLayout>} />
          <Route path="/banner"   element={<PageLayout><BannerPage /></PageLayout>} />
          <Route path="/files"    element={<PageLayout><FilesPage /></PageLayout>} />
          <Route path="/download" element={<PageLayout><DownloadPage /></PageLayout>} />
        </Routes>

        <InfoSection onOpenGuide={() => setModal('guide')} />
        <Footer />

        {welcomeOpen && <WelcomeModal onClose={() => setWelcomeOpen(false)} />}
        {modal === 'about' && <AboutModal onClose={() => setModal(null)} />}
        {modal === 'login' && <LoginModal onClose={() => setModal(null)} />}
        {modal === 'guide' && <GuideModal onClose={() => setModal(null)} />}
      </div>
    </BrowserRouter>
  )
}
