import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { TEMPLATES } from '../../lib/templates'
import { useModuleStore } from '../../store/moduleStore'
import { generateId } from '../../lib/utils'

interface Props {
  onClose: () => void
}

export function TemplatesModal({ onClose }: Props) {
  const store = useModuleStore()

  function applyTemplate(tpl: typeof TEMPLATES[0]) {
    const blocks = tpl.blocks()
    store.importJSON(JSON.stringify({
      id: generateId(),
      title: tpl.moduleTitle,
      description: tpl.moduleDescription,
      blocks,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }))
    onClose()
  }

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            width: '100%', maxWidth: 560,
            boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '20px 24px', borderBottom: '1px solid var(--border)',
          }}>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', margin: 0 }}>Start from a Template</h2>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                Choose a pre-built lesson — replaces current content
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: 6, borderRadius: 8, border: 'none', cursor: 'pointer',
                background: 'var(--surface2)', color: 'var(--text-muted)',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Template cards */}
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => applyTemplate(tpl)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  gap: 10, padding: '16px 18px', borderRadius: 14,
                  border: '1px solid var(--border)',
                  background: 'var(--surface2)',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'border-color 0.15s, background 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#6366f1'
                  e.currentTarget.style.background = 'rgba(99,102,241,0.06)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--surface2)'
                }}
              >
                <span style={{ fontSize: 28 }}>{tpl.emoji}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                    {tpl.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {tpl.description}
                  </div>
                </div>
                <div style={{
                  fontSize: 10, color: '#6366f1',
                  background: 'rgba(99,102,241,0.1)',
                  padding: '2px 8px', borderRadius: 999, fontWeight: 500,
                }}>
                  {tpl.blocks().length} blocks
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
