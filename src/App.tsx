import { useEffect, useState } from 'react'
import { useModuleStore } from './store/moduleStore'
import { Toolbar } from './components/ui/Toolbar'
import { EditorCanvas } from './components/editor/EditorCanvas'
import { PreviewPanel } from './components/preview/PreviewPanel'

function App() {
  const [showPreview, setShowPreview] = useState(false)
  const loadFromStorage = useModuleStore((s) => s.loadFromStorage)

  useEffect(() => {
    loadFromStorage()
  }, [loadFromStorage])

  useEffect(() => {
    const { undo, redo, canUndo, canRedo } = useModuleStore.getState()
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        if (canUndo()) undo()
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault()
        if (canRedo()) redo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', overflow: 'hidden' }}>
      <Toolbar showPreview={showPreview} onTogglePreview={() => setShowPreview((v) => !v)} />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>
        {!showPreview && (
          <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <EditorCanvas />
          </div>
        )}

        {showPreview && (
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <PreviewPanel />
          </div>
        )}

        {!showPreview && (
          <div style={{ width: 320, flexShrink: 0, borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="hidden lg:flex">
            <PreviewPanel />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
