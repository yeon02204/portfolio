import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { personalInfo, contactInfo } from '../data/personal'

export default function Contact({ t }) {
  const [ref, inView] = useInView()
  const [copied, setCopied] = useState(false)

  const links = [
    { label: 'GitHub',   href: contactInfo.github,   display: contactInfo.github?.replace('https://github.com/', '@'), icon: '⬡' },
    { label: 'Email',    href: `mailto:${contactInfo.email}`, display: contactInfo.email, icon: '@' },
    ...(contactInfo.linkedin ? [{ label: 'LinkedIn', href: contactInfo.linkedin, display: 'linkedin.com/in/…', icon: 'in' }] : []),
    ...(contactInfo.blog ? [{ label: 'Blog', href: contactInfo.blog, display: 'Visit Blog', icon: '◎' }] : []),
  ]

  const fu = (i) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="contact" ref={ref} style={{ padding: '110px 0 60px', position: 'relative' }}>
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: 500, height: 500, borderRadius: '50%', pointerEvents: 'none',
        background: `radial-gradient(circle, ${t.accent}06 0%, transparent 70%)` }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <motion.div {...fu(0)} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 52 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: t.accent }}>04.</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(24px,4vw,36px)', fontWeight: 900, color: t.text, margin: 0 }}>
            Contact
          </h2>
          <div style={{ flex: 1, height: 1, background: t.border, maxWidth: 240 }} />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }}>
          {/* Left */}
          <div>
            <motion.h3 {...fu(1)}
              style={{ fontFamily: "'Syne',sans-serif", fontWeight: 900, color: t.text,
                fontSize: 'clamp(26px,4vw,42px)', lineHeight: 1.2, margin: '0 0 20px' }}>
              함께 만들어요<br />
              <span style={{ background: `linear-gradient(135deg, ${t.accent}, ${t.accentDeep})`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                무언가 멋진 것을.
              </span>
            </motion.h3>
            <motion.p {...fu(2)}
              style={{ color: t.textSub, lineHeight: 1.85, maxWidth: 380, marginBottom: 30, fontSize: 14 }}>
              새로운 기회, 협업 제안, 또는 그냥 안녕 인사도 환영합니다.
              언제든 편하게 연락 주세요 🌸
            </motion.p>
            <motion.a {...fu(3)} href={`mailto:${contactInfo.email}`}
              style={{ display: 'inline-block', padding: '13px 30px',
                border: `1px solid ${t.accent}60`, color: t.accent,
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13,
                borderRadius: 12, textDecoration: 'none', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.background = `${t.accent}0e`; e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.boxShadow = `0 0 28px ${t.glow}` }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${t.accent}60`; e.currentTarget.style.boxShadow = 'none' }}>
              이메일 보내기 →
            </motion.a>
          </div>

          {/* Right: Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {links.map((l, i) => (
              <motion.a key={l.label} {...fu(i + 3)} href={l.href}
                target={l.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px',
                  background: t.surface, border: `1px solid ${t.border}`,
                  borderRadius: 14, textDecoration: 'none', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.borderColor = `${t.accent}50`; e.currentTarget.style.boxShadow = `0 4px 20px ${t.shadow}` }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = t.border; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', background: `${t.accent}14`, color: t.accent,
                  fontFamily: 'monospace', fontWeight: 700, fontSize: 14 }}>
                  {l.icon}
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted,
                    textTransform: 'uppercase', letterSpacing: 2, marginBottom: 3 }}>{l.label}</div>
                  <div style={{ color: t.textSub, fontSize: 13 }}>{l.display}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: t.textMuted }}>→</span>
              </motion.a>
            ))}

            {/* Copy email */}
            <motion.button {...fu(links.length + 3)}
              onClick={() => { navigator.clipboard.writeText(contactInfo.email); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
              style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px',
                background: t.surface, border: `1px dashed ${t.border}`,
                borderRadius: 14, cursor: 'pointer', textAlign: 'left', transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${t.accent}50`}
              onMouseLeave={e => e.currentTarget.style.borderColor = t.border}>
              <div style={{ width: 42, height: 42, borderRadius: 11, display: 'flex', alignItems: 'center',
                justifyContent: 'center', background: `${t.accent}14`, color: t.accent, fontSize: 18 }}>
                {copied ? '✓' : '⧉'}
              </div>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted,
                  textTransform: 'uppercase', letterSpacing: 2, marginBottom: 3 }}>Quick Copy</div>
                <div style={{ color: copied ? '#4ade80' : t.textSub, fontSize: 13, transition: 'color 0.3s' }}>
                  {copied ? '✓ 이메일 복사됨!' : '이메일 주소 복사하기'}
                </div>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 64, paddingTop: 24, borderTop: `1px solid ${t.border}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted }}>
            ✦ {personalInfo.nameEn}
          </span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted }}>
            React · Vite · Framer Motion · 🌸
          </span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted }}>
            2025 © {personalInfo.name}
          </span>
        </div>
      </div>
    </section>
  )
}
