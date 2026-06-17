import { Undo2, Redo2, Download, Upload, Eye, EyeOff, Sun, Moon, LayoutTemplate, FileDown } from 'lucide-react'
import { useModuleStore } from '../../store/moduleStore'
import { useRef, useState } from 'react'
import { TemplatesModal } from './TemplatesModal'
import { usePDFExport } from './PDFExport'

interface Props {
  showPreview: boolean
  onTogglePreview: () => void
}

export function Toolbar({ showPreview, onTogglePreview }: Props) {
  const { undo, redo, canUndo, canRedo, exportJSON, importJSON, theme, toggleTheme } = useModuleStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [showTemplates, setShowTemplates] = useState(false)
  const { handlePrint, PrintContent } = usePDFExport()

  function handleExport() {
    const json = exportJSON()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'module.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => importJSON(ev.target?.result as string)
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <>
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '14px 24px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
        flexShrink: 0, gap: 8,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 16 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8, background: '#6366f1',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 13, fontWeight: 700, flexShrink: 0,
          }}>F</div>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>
            FinEdu Builder
          </span>
        </div>

        <div style={{ flex: 1 }} />

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>

          {/* Templates button */}
          <button
            onClick={() => setShowTemplates(true)}
            title="Start from template"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 12px', borderRadius: 8, border: 'none',
              background: 'var(--surface2)', color: 'var(--text-muted)',
              fontSize: 12, fontWeight: 500, cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = '#6366f1' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <LayoutTemplate size={14} />
            Templates
          </button>

          <Divider />

          <IconBtn onClick={undo} disabled={!canUndo()} title="Undo (Ctrl+Z)"><Undo2 size={16} /></IconBtn>
          <IconBtn onClick={redo} disabled={!canRedo()} title="Redo (Ctrl+Y)"><Redo2 size={16} /></IconBtn>

          <Divider />

          <IconBtn onClick={handleExport} title="Export JSON"><Download size={16} /></IconBtn>
          <IconBtn onClick={() => fileRef.current?.click()} title="Import JSON"><Upload size={16} /></IconBtn>
          <input ref={fileRef} type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />

          {/* PDF Export */}
          <IconBtn onClick={() => handlePrint()} title="Export as PDF"><FileDown size={16} /></IconBtn>

          <Divider />

          <IconBtn onClick={toggleTheme} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </IconBtn>

          <Divider />

          <button
            onClick={onTogglePreview}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 8, border: 'none',
              background: showPreview ? '#6366f1' : 'var(--surface2)',
              color: showPreview ? 'white' : 'var(--text-muted)',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPreview ? 'Editor' : 'Preview'}
          </button>
        </div>
      </div>

      {showTemplates && <TemplatesModal onClose={() => setShowTemplates(false)} />}
      <PrintContent />
    </>
  )
}

function IconBtn({ children, onClick, disabled, title }: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  title?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        padding: '7px 8px', borderRadius: 8, border: 'none',
        background: 'transparent', color: 'var(--text-muted)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.3 : 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 0.15s, color 0.15s',
      }}
      onMouseEnter={(e) => { if (!disabled) { e.currentTarget.style.background = 'var(--surface2)'; e.currentTarget.style.color = 'var(--text)' } }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' }}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 6px' }} />
}
