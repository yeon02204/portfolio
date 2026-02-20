import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/personal'

const navLinks = [
  { href: '#about',    label: 'About',    num: '01' },
  { href: '#stack',    label: 'Stack',    num: '02' },
  { href: '#projects', label: 'Projects', num: '03' },
  { href: '#contact',  label: 'Contact',  num: '04' },
]

function ThemeToggle({ isDark, toggle, t }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={toggle}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '6px 14px', borderRadius: 999, cursor: 'pointer',
        background: hov ? t.surface2 : t.surface,
        border: `1px solid ${hov ? t.accent : t.border}`,
        transition: 'all 0.3s',
      }}
    >
      <span style={{ fontSize: 14 }}>{isDark ? '☀️' : '🌙'}</span>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted }}>
        {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  )
}

export default function Navbar({ isDark, toggleTheme, t }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 62,
        background: scrolled
          ? (isDark ? 'rgba(18,11,14,0.93)' : 'rgba(255,245,248,0.93)')
          : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? `1px solid ${t.border}` : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div style={{
        maxWidth: 1100, margin: '0 auto', padding: '0 28px', height: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#" style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 22,
          letterSpacing: -1, color: t.text, textDecoration: 'none',
        }}>
          <span style={{ color: t.accent }}>✦</span> JY<span style={{ color: t.accent }}>.</span>
        </a>

        {/* Desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              style={{
                fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
                color: t.textMuted, textDecoration: 'none',
                paddingBottom: 2, borderBottom: '1px solid transparent',
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = t.accent; e.currentTarget.style.borderBottomColor = t.accent }}
              onMouseLeave={e => { e.currentTarget.style.color = t.textMuted; e.currentTarget.style.borderBottomColor = 'transparent' }}
            >
              <span style={{ color: t.accent, opacity: 0.6 }}>{link.num}. </span>{link.label}
            </motion.a>
          ))}
          <ThemeToggle isDark={isDark} toggle={toggleTheme} t={t} />
        </div>
      </div>
    </motion.header>
  )
}
