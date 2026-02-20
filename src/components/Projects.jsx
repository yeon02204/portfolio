import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { projects } from '../data/projects'

function ProjectCard({ p, index, visible, t, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: t.surface,
        border: `1px solid ${hov ? t.accent + '45' : t.border}`,
        borderRadius: 18, overflow: 'hidden', cursor: 'pointer',
        opacity: visible ? 1 : 0,
        transform: visible ? `translateY(${hov ? -5 : 0}px)` : 'translateY(36px)',
        transition: `opacity 0.6s ease ${index * 0.1}s, transform ${hov ? '0.25s' : '0.6s'} ease ${hov ? 0 : index * 0.1}s, box-shadow 0.3s, border-color 0.3s`,
        boxShadow: hov ? `0 20px 50px ${t.shadow}` : `0 4px 16px ${t.shadow}30`,
      }}
    >
      {/* Top bar */}
      <div style={{ height: 3,
        background: hov
          ? `linear-gradient(90deg, ${t.accent}, ${t.accentDeep}, transparent)`
          : `linear-gradient(90deg, ${t.accent}45, transparent)`,
        transition: 'all 0.5s' }} />

      {/* Illustration */}
      <div style={{ height: 128, background: t.surface2, position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>

        {p.imageUrl ? (
          <img
            src={p.imageUrl}
            alt={p.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 44, color: t.accent,
            opacity: hov ? 0.28 : 0.1, transition: 'all 0.5s',
            transform: hov ? 'scale(1.14)' : 'scale(1)' }}>{'{ }'}</div>
        )}

        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(circle at 50% 50%, ${t.accent}07, transparent 70%)` }} />
        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 5 }}>
          {p.tags.map(tag => (
            <span key={tag} style={{ padding: '2px 8px', fontFamily: "'JetBrains Mono',monospace",
              fontSize: 9, borderRadius: 4, background: `${t.accent}18`, color: t.accent }}>{tag}</span>
          ))}
        </div>
        <span style={{ position: 'absolute', top: 10, right: 10,
          fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted }}>{p.year}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px' }}>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 900,
          color: t.text, margin: '0 0 6px', letterSpacing: -0.3 }}>{p.title}</h3>
        <p style={{ color: t.textSub, fontSize: 13, lineHeight: 1.75, margin: '0 0 14px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {p.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
          {p.tech.slice(0, 4).map(tk => (
            <span key={tk} style={{ padding: '2px 8px', fontFamily: "'JetBrains Mono',monospace",
              fontSize: 10, border: `1px solid ${t.border}`, borderRadius: 4,
              color: t.textMuted, background: t.bg }}>{tk}</span>
          ))}
          {p.tech.length > 4 && (
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted, alignSelf: 'center' }}>
              +{p.tech.length - 4}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.accent,
            opacity: hov ? 1 : 0, transition: 'opacity 0.3s' }}>자세히 보기 →</span>
        </div>
      </div>
    </div>
  )
}

function ProjectModal({ p, t, onClose }) {
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)' }}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 580, background: t.surface,
          border: `1px solid ${t.border}`, borderRadius: 22, overflow: 'hidden',
          boxShadow: `0 32px 80px ${t.shadow}`,
          maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* 상단 그라디언트 바 */}
        <div style={{ height: 3, background: `linear-gradient(90deg, ${t.accent}, ${t.accentDeep}, transparent)` }} />

        {/* 썸네일 이미지 — 상단 */}
        {p.imageUrl && (
          <div style={{ height: 200, overflow: 'hidden' }}>
            <img src={p.imageUrl} alt={p.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ padding: '28px 30px' }}>
          {/* 헤더 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
            <div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{ padding: '2px 8px', fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 10, borderRadius: 4, background: `${t.accent}18`, color: t.accent }}>{tag}</span>
                ))}
              </div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 900,
                color: t.text, margin: '0 0 4px' }}>{p.title}</h3>
              <p style={{ color: t.textMuted, fontSize: 13, margin: 0 }}>{p.subtitle}</p>
            </div>
            <button onClick={onClose}
              style={{ background: 'none', border: 'none', color: t.textMuted,
                fontSize: 20, cursor: 'pointer', alignSelf: 'flex-start', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = t.text}
              onMouseLeave={e => e.target.style.color = t.textMuted}>✕</button>
          </div>

          {/* 설명 */}
          <p style={{ color: t.textSub, lineHeight: 1.85, marginBottom: 20, fontSize: 14 }}>
            {p.longDescription}
          </p>

          {/* 메트릭 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 20 }}>
            {p.metrics.map(m => (
              <div key={m} style={{ padding: '10px 8px', background: t.surface2,
                border: `1px solid ${t.border}`, borderRadius: 10, textAlign: 'center',
                fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textSub }}>{m}</div>
            ))}
          </div>

          {/* 기술 스택 */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted,
              textTransform: 'uppercase', letterSpacing: 3, marginBottom: 10 }}>Tech Stack</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {p.tech.map(tk => (
                <span key={tk} style={{ padding: '4px 10px', fontFamily: "'JetBrains Mono',monospace",
                  fontSize: 11, border: `1px solid ${t.border}`, borderRadius: 5,
                  color: t.textSub, background: t.bg }}>{tk}</span>
              ))}
            </div>
          </div>

          {/* 버튼 — GitHub + Live 나란히 */}
          <div style={{ display: 'flex', gap: 10 }}>
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, display: 'block', padding: '12px', textAlign: 'center',
                  border: `1px solid ${t.border}`, borderRadius: 12, textDecoration: 'none',
                  fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13,
                  color: t.accent, transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.background = `${t.accent}0c` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = 'transparent' }}>
                GitHub →
              </a>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, display: 'block', padding: '12px', textAlign: 'center',
                  background: t.accent, borderRadius: 12, textDecoration: 'none',
                  fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13,
                  color: '#fff', transition: 'all 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                🚀 Live 사이트 →
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects({ t }) {
  const [ref, inView] = useInView()
  const [modal, setModal] = useState(null)
  const featured = projects.filter(p => p.featured)
  const others   = projects.filter(p => !p.featured)

  return (
    <section id="projects" ref={ref} style={{ padding: '110px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}
        >
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: t.accent }}>03.</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(24px,4vw,36px)', fontWeight: 900, color: t.text, margin: 0 }}>
            Projects
          </h2>
          <div style={{ flex: 1, height: 1, background: t.border, maxWidth: 240 }} />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16, marginBottom: 12 }}>
          {featured.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} visible={inView} t={t} onClick={() => setModal(p)} />
          ))}
        </div>

        {others.length > 0 && (
          <>
            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: t.textMuted,
              textTransform: 'uppercase', letterSpacing: 3, margin: '24px 0 12px' }}>Other Projects</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
              {others.map((p, i) => (
                <ProjectCard key={p.id} p={p} index={featured.length + i} visible={inView} t={t} onClick={() => setModal(p)} />
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {modal && <ProjectModal p={modal} t={t} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  )
}