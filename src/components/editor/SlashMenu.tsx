import { useEffect, useRef, useState } from 'react'
import {
  Type, AlignLeft, HelpCircle, Calculator, Info, Minus,
  Image, BookOpen, Award, BarChart2, Lightbulb,
} from 'lucide-react'
import type { BlockType } from '../../types/index'

const ALL_ITEMS: { type: BlockType; label: string; desc: string; icon: React.ReactNode; keywords: string[] }[] = [
  { type: 'heading',    label: 'Heading',     desc: 'H1, H2 or H3 title',           icon: <Type size={15} />,        keywords: ['h1','h2','h3','title','head'] },
  { type: 'text',       label: 'Text',        desc: 'Plain rich text',               icon: <AlignLeft size={15} />,   keywords: ['paragraph','body','write'] },
  { type: 'quiz',       label: 'Quiz',        desc: 'Multiple choice question',      icon: <HelpCircle size={15} />,  keywords: ['mcq','question','test'] },
  { type: 'calculator', label: 'Calculator',  desc: 'EMI / SIP / Compound',          icon: <Calculator size={15} />,  keywords: ['emi','sip','compound','math','finance'] },
  { type: 'callout',    label: 'Callout',     desc: 'Info, warning, success, danger',icon: <Info size={15} />,        keywords: ['note','alert','warn','info'] },
  { type: 'tip',        label: 'Tip',         desc: 'Pro tip or insight',            icon: <Lightbulb size={15} />,   keywords: ['hint','insight','protip'] },
  { type: 'keyterm',    label: 'Key Term',    desc: 'Term + definition',             icon: <BookOpen size={15} />,    keywords: ['define','glossary','word'] },
  { type: 'badge',      label: 'Badge',       desc: 'Achievement badge',             icon: <Award size={15} />,       keywords: ['award','achievement','trophy'] },
  { type: 'progress',   label: 'Progress',    desc: 'Progress bar tracker',          icon: <BarChart2 size={15} />,   keywords: ['bar','tracker','percent'] },
  { type: 'image',      label: 'Image',       desc: 'Embed image with caption',      icon: <Image size={15} />,       keywords: ['photo','picture','img'] },
  { type: 'divider',    label: 'Divider',     desc: 'Horizontal separator',          icon: <Minus size={15} />,       keywords: ['line','separator','hr'] },
]

interface Props {
  query: string
  anchorRect: DOMRect | null
  onSelect: (type: BlockType) => void
  onClose: () => void
}

export function SlashMenu({ query, anchorRect, onSelect, onClose }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  const filtered = ALL_ITEMS.filter((item) => {
    const q = query.toLowerCase()
    return item.label.toLowerCase().includes(q) || item.keywords.some((k) => k.includes(q))
  })

  useEffect(() => { setActiveIndex(0) }, [query])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => (i + 1) % filtered.length) }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length) }
      if (e.key === 'Enter')     { e.preventDefault(); if (filtered[activeIndex]) onSelect(filtered[activeIndex].type) }
      if (e.key === 'Escape')    { onClose() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [filtered, activeIndex, onSelect, onClose])

  if (!anchorRect || filtered.length === 0) return null

  const top = anchorRect.bottom + window.scrollY + 6
  const left = anchorRect.left + window.scrollX

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        top: top,
        left: Math.min(left, window.innerWidth - 280),
        zIndex: 9999,
        width: 260,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        animation: 'fadeIn 0.1s ease',
      }}
    >
      <div style={{ padding: '6px 10px 4px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
          Blocks {query && `— "${query}"`}
        </span>
      </div>
      <div style={{ maxHeight: 320, overflowY: 'auto', padding: 6 }}>
        {filtered.map((item, i) => (
          <button
            key={item.type}
            onMouseDown={(e) => { e.preventDefault(); onSelect(item.type) }}
            onMouseEnter={() => setActiveIndex(i)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              width: '100%', padding: '8px 10px', borderRadius: 8,
              border: 'none', cursor: 'pointer', textAlign: 'left',
              background: i === activeIndex ? 'var(--surface2)' : 'transparent',
              transition: 'background 0.1s',
            }}
          >
            <div style={{
              width: 30, height: 30, borderRadius: 7, flexShrink: 0,
              background: i === activeIndex ? '#6366f1' : 'var(--surface2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: i === activeIndex ? 'white' : 'var(--text-muted)',
              transition: 'all 0.1s',
            }}>
              {item.icon}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{item.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{item.desc}</div>
            </div>
          </button>
        ))}
      </div>
      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(-4px) } to { opacity:1; transform:translateY(0) } }`}</style>
    </div>
  )
}
