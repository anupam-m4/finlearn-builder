import { useState } from 'react'
import { Monitor, Tablet, Smartphone } from 'lucide-react'
import { useModuleStore } from '../../store/moduleStore'
import { BlockRenderer } from '../blocks/BlockRenderer'
import type { DevicePreview } from '../../types/index'
import { motion } from 'framer-motion'

const DEVICES: { type: DevicePreview; icon: React.ReactNode; width: string; label: string }[] = [
  { type: 'desktop', icon: <Monitor size={14} />, width: '100%', label: 'Desktop' },
  { type: 'tablet', icon: <Tablet size={14} />, width: '768px', label: 'Tablet' },
  { type: 'mobile', icon: <Smartphone size={14} />, width: '375px', label: 'Mobile' },
]

export function PreviewPanel() {
  const [device, setDevice] = useState<DevicePreview>('desktop')
  const { module } = useModuleStore()
  const currentDevice = DEVICES.find((d) => d.type === device)!

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Device toggles */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '10px 16px', borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, marginRight: 4 }}>Preview</span>
        {DEVICES.map((d) => (
          <button
            key={d.type}
            onClick={() => setDevice(d.type)}
            title={d.label}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '5px 10px', borderRadius: 8, border: 'none',
              fontSize: 11, cursor: 'pointer', transition: 'all 0.15s',
              background: device === d.type ? '#6366f1' : 'transparent',
              color: device === d.type ? 'white' : 'var(--text-muted)',
            }}
            className={device !== d.type ? 'hover:bg-(--surface2) hover:text-(--text)' : ''}
          >
            {d.icon}
            <span>{d.label}</span>
          </button>
        ))}
      </div>

      {/* Scroll area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', justifyContent: 'center' }}>
        <motion.div
          layout
          animate={{ width: currentDevice.width }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          style={{
            background: 'var(--surface)', borderRadius: 16,
            border: '1px solid var(--border)', overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(0,0,0,0.12)', maxWidth: '100%',
          }}
        >
          <div style={{ padding: '28px 24px' }}>
            <div style={{ paddingBottom: 20, marginBottom: 20, borderBottom: '1px solid var(--border)' }}>
              <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{module.title}</h1>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{module.description}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {module.blocks.map((block) => (
                <div key={block.id}>
                  <BlockRenderer block={block} preview />
                </div>
              ))}
            </div>
            {module.blocks.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px 0', fontSize: 13 }}>
                No blocks yet. Add some from the editor.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
