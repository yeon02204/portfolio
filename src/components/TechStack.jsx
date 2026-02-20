import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { techStack, categoryLabels } from '../data/techStack'

function TechCard({ tech, index, visible, t }) {
  const [hov, setHov] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * 10,
      y: ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) * -10,
    })
  }

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setTilt({ x: 0, y: 0 }) }}
      onMouseMove={onMove}
      style={{
        padding: '16px 14px',
        background: t.surface,
        border: `1px solid ${hov ? tech.color + '55' : t.border}`,
        borderRadius: 14, cursor: 'default', position: 'relative', overflow: 'hidden',
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(500px) rotateX(${hov ? tilt.x : 0}deg) rotateY(${hov ? tilt.y : 0}deg) scale(${hov ? 1.06 : 1})`
          : 'translateY(28px)',
        transition: visible
          ? `opacity 0.55s ease ${index * 0.045}s, transform ${hov ? '0.1s' : '0.45s'} ease-out, border-color 0.3s`
          : `opacity 0.55s, transform 0.55s ease ${index * 0.045}s`,
        boxShadow: hov ? `0 0 24px ${tech.color}18, inset 0 0 28px ${tech.color}07` : 'none',
      }}
    >
      {hov && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', borderRadius: 14,
          background: `radial-gradient(circle at 50% 50%, ${tech.color}10, transparent 70%)` }} />
      )}
      <div style={{ fontSize: 22, marginBottom: 8 }}>{tech.icon}</div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 8,
        color: hov ? tech.color : t.text, transition: 'color 0.3s' }}>
        {tech.name}
      </div>
      <div style={{ height: 2, background: t.border, borderRadius: 1, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 1,
          background: hov ? tech.color : t.border,
          width: visible ? `${tech.level}%` : '0%',
          transition: `width 0.85s ease ${index * 0.045 + 0.4}s, background 0.3s`,
        }} />
      </div>
    </div>
  )
}

export default function TechStack({ t }) {
  const [ref, inView] = useInView()
  const [cat, setCat] = useState('all')
  const filtered = cat === 'all' ? techStack : techStack.filter(x => x.cat === cat)

  return (
    <section id="stack" ref={ref} style={{ padding: '110px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 38 }}
        >
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: t.accent }}>02.</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(24px,4vw,36px)', fontWeight: 900, color: t.text, margin: 0 }}>
            Tech Stack
          </h2>
          <div style={{ flex: 1, height: 1, background: t.border, maxWidth: 240 }} />
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}
        >
          {[['all', 'All'], ...Object.entries(categoryLabels)].map(([k, label]) => (
            <button key={k} onClick={() => setCat(k)} style={{
              padding: '5px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
              borderRadius: 999, cursor: 'pointer', transition: 'all 0.3s',
              background: cat === k ? `${t.accent}18` : 'transparent',
              border: `1px solid ${cat === k ? t.accent + '60' : t.border}`,
              color: cat === k ? t.accent : t.textMuted,
            }}>{label}</button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          key={cat}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(125px, 1fr))', gap: 12 }}
        >
          {filtered.map((tech, i) => (
            <TechCard key={tech.id} tech={tech} index={i} visible={inView} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
