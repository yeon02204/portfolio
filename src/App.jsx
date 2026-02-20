import { useState, useEffect } from 'react'
import './styles/globals.css'
import { THEMES } from './data/theme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  // 다크/라이트 모드 상태 (기본: 다크)
  const [isDark, setIsDark] = useState(true)
  const t = THEMES[isDark ? 'dark' : 'light']

  return (
    <div style={{
      background: t.bg,
      color: t.text,
      minHeight: '100vh',
      overflowX: 'hidden',
      transition: 'background 0.45s ease, color 0.45s ease',
    }}>
      {/* Global keyframe animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');

        ::selection { background: rgba(255,140,175,0.25); }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: ${t.bg}; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 2px; }

        @keyframes pingDot {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.25; transform:scale(1.9); }
        }
        @keyframes floatUp   { 0%,100%{transform:translateY(-5px)} 50%{transform:translateY(5px)} }
        @keyframes floatDown { 0%,100%{transform:translateY(5px)}  50%{transform:translateY(-5px)} }
        @keyframes spinRing1 { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes heroOrb1  { 0%,100%{opacity:0.5;transform:scale(1)}   50%{opacity:1;transform:scale(1.08)} }
        @keyframes heroOrb2  { 0%,100%{opacity:0.35}                     50%{opacity:0.8} }
        @keyframes scrollBob { 0%,100%{transform:scaleY(1)}              50%{transform:scaleY(1.5)} }
      `}</style>

      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark(d => !d)}
        t={t}
      />
      <main>
        <Hero    t={t} isDark={isDark} />
        <About   t={t} />
        <TechStack t={t} />
        <Projects  t={t} />
        <Contact   t={t} />
      </main>
    </div>
  )
}
