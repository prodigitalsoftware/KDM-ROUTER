# W-Media Clone

A faithful clone of [w-media.site](https://w-media.site/) — a Khmer-language all-in-one AI video studio (batch converter, story-telling engine, AI dubbing, Meta Cleanser, Banner Studio, downloader).

Built with **Vite + React 19 + Tailwind CSS 3** to match the original stack.

## Stack

- Vite 8 / React 19 / React Router 7
- Tailwind CSS 3 (custom `Kantumruy Pro` font family)
- Inline Lucide-style SVG icons (no icon dependency)
- Stateless, fully client-side

## Features

- **React Router** SPA with 9 routes — every nav tab is a real page, not a placeholder
- Sticky header with horizontally-scrollable nav tabs (NavLink active state)
- Video Batch Converter card with drag & drop + click upload (`/`)
- Merge / Split / Anti-Copyright Suite toggle rows
- Collapsible Image Settings panel (brightness, saturation, contrast, gamma, volume sliders + 5 mini toggles)
- Collapsible Hardware Encoder panel (preset select, flip, speed, crop, resize)
- Dark action bar with Start Conversion button (disabled until files selected)
- Right sidebar: live System Logs terminal + Clear Temp Files button
- 8 feature pages with Khmer content + feature cards + CTAs:
  - `/story`    — Movie Storytelling Engine (DramaBox / ReelShort → long-form)
  - `/meta`     — Audio & Video Cleanser (Anti-Copyright)
  - `/lyrics`   — AI Lyrics Writer (Khmer rhyme & meter)
  - `/prompt`   — Sora / Veo / Runway / Kling prompt generator
  - `/ads`      — Multi-platform ad creative studio
  - `/banner`   — 3D cinematic banner designer
  - `/files`    — Cloud file manager
  - `/download` — Multi-source video downloader (DramaBox / ReelShort / Douyin / TikTok / Facebook / YouTube / Instagram)
- Info section with feature tags + FAQ button
- Footer with visitor counter, WordPress badge, contact links
- Welcome modal + About / Login / FAQ modals
- `vercel.json` included for SPA rewrites on Vercel deploy

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## File structure

```
src/
├── App.jsx                  # BrowserRouter + Routes
├── main.jsx                 # React root
├── index.css                # Tailwind directives + slider styles
├── icons/
│   └── index.jsx            # 30+ inline Lucide-style icons
├── components/
│   ├── Header.jsx           # Logo + NavLink tabs + About/Login
│   ├── Converter.jsx        # Main 8-col converter panel
│   ├── Sidebar.jsx          # System Logs + Clear temp
│   ├── InfoSection.jsx      # Feature tags + FAQ button
│   ├── Footer.jsx           # Copyright + contacts + counters
│   ├── PageShell.jsx        # Reusable page header / feature card / CTA
│   ├── WelcomeModal.jsx     # Onboarding overlay
│   └── Modals.jsx           # About / Login / FAQ
└── pages/
    ├── StoryPage.jsx        # /story
    ├── MetaPage.jsx         # /meta
    ├── LyricsPage.jsx       # /lyrics
    ├── PromptPage.jsx       # /prompt
    ├── AdsPage.jsx          # /ads
    ├── BannerPage.jsx       # /banner
    ├── FilesPage.jsx        # /files
    └── DownloadPage.jsx     # /download
```

## License & attribution

UI clone for educational purposes. Original site © 2026 hangkhmer.com.
