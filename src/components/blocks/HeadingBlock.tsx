import { useState, useCallback, useRef } from 'react'
import type { HeadingBlockData, BlockType } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { SlashMenu } from '../editor/SlashMenu'

interface Props {
  id: string
  data: HeadingBlockData
  preview?: boolean
}

const FONT_SIZES = { 1: 32, 2: 24, 3: 20 }
const FONT_WEIGHTS = { 1: 700, 2: 600, 3: 600 }

export function HeadingBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const addBlock = useModuleStore((s) => s.addBlock)
  const [slashQuery, setSlashQuery] = useState<string | null>(null)
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const closeSlash = useCallback(() => { setSlashQuery(null); setAnchorRect(null) }, [])

  const handleSlashSelect = useCallback((type: BlockType) => {
    // Remove the slash + query from the heading input
    const slashIdx = data.content.lastIndexOf('/')
    if (slashIdx !== -1) updateBlock(id, { content: data.content.slice(0, slashIdx) })
    addBlock(type, id)
    closeSlash()
  }, [data.content, id, updateBlock, addBlock, closeSlash])

  const handleChange = (value: string) => {
    updateBlock(id, { content: value })
    const slashIdx = value.lastIndexOf('/')
    if (slashIdx !== -1) {
      const charBefore = value[slashIdx - 1]
      if (slashIdx === 0 || charBefore === ' ') {
        const query = value.slice(slashIdx + 1)
        if (!query.includes(' ')) {
          setSlashQuery(query)
          const rect = inputRef.current?.getBoundingClientRect()
          if (rect) setAnchorRect(rect)
          return
        }
      }
    }
    closeSlash()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeSlash()
  }

  if (preview) {
    return (
      <p style={{
        fontSize: FONT_SIZES[data.level], fontWeight: FONT_WEIGHTS[data.level],
        color: 'var(--text)', margin: 0, lineHeight: 1.25,
      }}>
        {data.content}
      </p>
    )
  }

  return (
    <div>
      {/* Level switcher */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
        {([1, 2, 3] as const).map((l) => (
          <button
            key={l}
            onClick={() => updateBlock(id, { level: l })}
            style={{
              fontSize: 11, padding: '2px 8px', borderRadius: 6,
              border: 'none', cursor: 'pointer',
              background: data.level === l ? '#6366f1' : 'var(--surface2)',
              color: data.level === l ? 'white' : 'var(--text-muted)',
              fontWeight: 600, transition: 'all 0.15s',
            }}
          >
            H{l}
          </button>
        ))}
      </div>

      <input
        ref={inputRef}
        value={data.content}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{
          display: 'block', width: '100%', background: 'transparent',
          border: 'none', outline: 'none', color: 'var(--text)',
          fontSize: FONT_SIZES[data.level], fontWeight: FONT_WEIGHTS[data.level],
          lineHeight: 1.25,
        }}
        placeholder={`Heading ${data.level}... (type / to insert a block)`}
      />

      {slashQuery !== null && (
        <SlashMenu
          query={slashQuery}
          anchorRect={anchorRect}
          onSelect={handleSlashSelect}
          onClose={closeSlash}
        />
      )}
    </div>
  )
}
