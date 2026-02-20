import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { personalInfo, strengths } from '../data/personal'

const stats = [
  { v: '2mo',  l: '독학 기간' },
  { v: '4+',   l: '완성 프로젝트' },
  { v: '3+',   l: 'AI API 통합' },
  { v: '100%', l: '열정' },
]

export default function About({ t }) {
  const [ref, inView] = useInView()

  const fu = (i) => ({
    initial: { opacity: 0, y: 36 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="about" ref={ref} style={{ padding: '110px 0', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 1, height: 80, background: `linear-gradient(to bottom, transparent, ${t.border}, transparent)` }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <motion.div {...fu(0)} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: t.accent }}>01.</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(24px,4vw,36px)', fontWeight: 900, color: t.text, margin: 0 }}>
            About Me
          </h2>
          <div style={{ flex: 1, height: 1, background: t.border, maxWidth: 240 }} />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' }}>
          {/* Left: Bio + Strengths */}
          <div>
            {personalInfo.bio.map((p, i) => (
              <motion.p key={i} {...fu(i + 1)}
                style={{ color: t.textSub, lineHeight: 1.9, marginBottom: 18, fontSize: 15 }}>
                {p}
              </motion.p>
            ))}

            {/* Strengths */}
            <motion.div {...fu(4)} style={{ marginTop: 24 }}>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted,
                letterSpacing: 3, textTransform: 'uppercase', marginBottom: 14 }}>
                강점 & 역량
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {strengths.map((s) => {
                  const [hov, setHov] = useState(false)
                  return (
                    <div key={s.title}
                      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                      style={{ padding: '14px 16px',
                        background: hov ? t.surface2 : t.surface,
                        border: `1px solid ${hov ? t.accent + '60' : t.border}`,
                        borderRadius: 12, cursor: 'default', transition: 'all 0.3s',
                        boxShadow: hov ? `0 4px 20px ${t.shadow}` : 'none' }}>
                      <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13,
                        color: hov ? t.accent : t.text, marginBottom: 5, transition: 'color 0.3s' }}>
                        {s.title}
                      </div>
                      <div style={{ fontSize: 11, color: t.textMuted, lineHeight: 1.65 }}>{s.desc}</div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Right: Stats + Terminal */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              {stats.map((s, i) => {
                const [hov, setHov] = useState(false)
                return (
                  <motion.div key={s.l} {...fu(i + 1)}
                    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                    style={{ padding: '20px 18px',
                      background: t.surface,
                      border: `1px solid ${hov ? t.accent : t.border}`,
                      borderRadius: 14, cursor: 'default', transition: 'all 0.3s',
                      boxShadow: hov ? `0 0 22px ${t.shadow}` : 'none' }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 34, fontWeight: 900,
                      color: t.accent, marginBottom: 4 }}>{s.v}</div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted }}>{s.l}</div>
                  </motion.div>
                )
              })}
            </div>

            {/* Terminal */}
            <motion.div {...fu(5)}
              style={{ padding: 18, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14 }}>
              <div style={{ display: 'flex', gap: 7, marginBottom: 12 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                  <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
                ))}
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted, marginLeft: 4 }}>
                  ~/shin-jeongyeon
                </span>
              </div>
              {[
                ['whoami',          personalInfo.nameEn,          t.text],
                ['cat role.txt',    'AI · Backend · Frontend',    t.accentDeep],
                ['echo $LOCATION',  'Bucheon, Korea',             t.textSub],
                ['echo $STATUS',    '✓ Available for work',       '#4ade80'],
              ].map(([cmd, out, oc], i) => (
                <div key={i} style={{ marginBottom: i < 3 ? 8 : 0 }}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: t.accent }}>$ </span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: t.textMuted }}>{cmd}</span>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: oc, paddingLeft: 14, marginTop: 2 }}>{out}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
