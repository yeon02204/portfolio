import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { personalInfo } from '../data/personal'

function RevealText({ children, delay = 0, style = {} }) {
  return (
    <div style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        style={style}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Hero({ t, isDark }) {
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })
  const rotateX = useTransform(springY, [-300, 300], [8, -8])
  const rotateY = useTransform(springX, [-300, 300], [-8, 8])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const fn = (e) => {
      const rect = el.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left - rect.width / 2)
      mouseY.set(e.clientY - rect.top - rect.height / 2)
    }
    el.addEventListener('mousemove', fn)
    return () => el.removeEventListener('mousemove', fn)
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden', paddingTop: 80 }}
    >
      {/* Background orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '0%', width: 580, height: 580,
        borderRadius: '50%',
        background: isDark ? 'rgba(255,140,175,0.06)' : 'rgba(255,100,150,0.08)',
        filter: 'blur(90px)', pointerEvents: 'none', animation: 'heroOrb1 7s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', bottom: '5%', right: '0%', width: 420, height: 420,
        borderRadius: '50%',
        background: isDark ? 'rgba(244,114,182,0.05)' : 'rgba(244,114,182,0.08)',
        filter: 'blur(80px)', pointerEvents: 'none', animation: 'heroOrb2 9s ease-in-out infinite' }} />

      {/* Grid */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        opacity: isDark ? 0.03 : 0.05,
        backgroundImage: `linear-gradient(${t.accent} 1px,transparent 1px),linear-gradient(90deg,${t.accent} 1px,transparent 1px)`,
        backgroundSize: '56px 56px' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr auto', gap: 56, alignItems: 'center' }}>

        {/* Text */}
        <div>
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28,
              padding: '6px 16px', borderRadius: 999,
              border: `1px solid ${t.border}`, background: t.surface }}
          >
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.accent,
              display: 'block', animation: 'pingDot 1.7s ease infinite' }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textSub }}>
              Available for work
            </span>
          </motion.div>

          {/* Tagline */}
          <RevealText delay={0.28} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
            color: t.accent, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>
            {personalInfo.tagline}
          </RevealText>

          {/* Name */}
          <RevealText delay={0.4} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 900,
            fontSize: 'clamp(46px,7.5vw,84px)', lineHeight: 1.0, color: t.text,
            letterSpacing: -2, marginBottom: 6 }}>
            {personalInfo.name}
          </RevealText>

          <RevealText delay={0.52} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700,
            fontSize: 'clamp(22px,3.5vw,40px)', color: t.textSub, marginBottom: 24 }}>
            {personalInfo.role}
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            style={{ color: t.textSub, lineHeight: 1.85, maxWidth: 480, marginBottom: 36, fontSize: 15 }}
          >
            {personalInfo.bio[0]}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <a href="#projects"
              style={{ padding: '13px 30px', background: t.accent,
                color: isDark ? '#3d1525' : '#fff',
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13,
                border: 'none', borderRadius: 10, cursor: 'pointer',
                textDecoration: 'none', display: 'inline-block', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform='scale(1.04)'; e.currentTarget.style.boxShadow=`0 0 30px ${t.glow}`; }}
              onMouseLeave={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='none'; }}>
              프로젝트 보기
            </a>
            <a href="#contact"
              style={{ padding: '13px 30px', background: 'transparent', color: t.accent,
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13,
                border: `1px solid ${t.border}`, borderRadius: 10, cursor: 'pointer',
                textDecoration: 'none', display: 'inline-block', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=t.accent; e.currentTarget.style.background=`${t.accent}0d`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=t.border; e.currentTarget.style.background='transparent'; }}>
              연락하기
            </a>
          </motion.div>
        </div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ width: 270, height: 270, position: 'relative' }}>
            {/* Rings */}
            <div style={{ position: 'absolute', inset: 0, borderRadius: 24,
              border: `1px solid ${t.accent}22`, animation: 'spinRing1 24s linear infinite' }} />
            <div style={{ position: 'absolute', inset: 14, borderRadius: 18,
              border: `1px dashed ${t.accentDeep}18`, animation: 'spinRing1 32s linear infinite reverse' }} />

            {/* Card */}
            <motion.div style={{ position: 'absolute', inset: 22, borderRadius: 16,
              overflow: 'hidden', border: `1px solid ${t.border}`, background: t.surface,
              rotateX, rotateY,
              boxShadow: `0 20px 52px ${t.shadow}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 8,
            }}>
              {personalInfo.avatarUrl ? (
                <img src={personalInfo.avatarUrl} alt={personalInfo.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <>
                  <div style={{ fontSize: 52 }}>🌸</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted }}>
                    Your Photo Here
                  </div>
                </>
              )}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 56,
                background: `linear-gradient(to top, ${t.surface}, transparent)` }} />
            </motion.div>

            {/* Badge: location */}
            <div style={{ position: 'absolute', top: -14, right: -16,
              background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12,
              padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: `0 8px 24px ${t.shadow}`, animation: 'floatUp 3.2s ease-in-out infinite' }}>
              <span>📍</span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textSub }}>
                Bucheon, KR
              </span>
            </div>

            {/* Badge: stack */}
            <div style={{ position: 'absolute', bottom: -14, left: -16,
              background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12,
              padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 4,
              boxShadow: `0 8px 24px ${t.shadow}`, animation: 'floatDown 3.8s ease-in-out infinite' }}>
              {['Spring', 'AI', 'React'].map((s, i) => (
                <span key={s}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.accent }}>{s}</span>
                  {i < 2 && <span style={{ color: t.border, margin: '0 3px' }}>·</span>}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
      >
        <div style={{ width: 1, height: 30, background: `linear-gradient(to bottom, ${t.accent}, transparent)`,
          animation: 'scrollBob 2s ease-in-out infinite' }} />
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 3,
          textTransform: 'uppercase', color: t.textMuted }}>scroll</span>
      </motion.div>
    </section>
  )
}
