import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { useState, useRef } from 'react'
import { useModuleStore } from '../../store/moduleStore'
import { BlockCard } from './BlockCard'
import type { BlockType } from '../../types/index'
import { SlashMenu } from './SlashMenu'

export function EditorCanvas() {
  const { module, selectedBlockId, selectBlock, reorderBlocks, addBlock } = useModuleStore()
  const [slashAfterId, setSlashAfterId] = useState<string | null>(null)
  const [slashAnchor, setSlashAnchor] = useState<DOMRect | null>(null)
  const addBtnRef = useRef<HTMLButtonElement>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      const oldIndex = module.blocks.findIndex((b) => b.id === active.id)
      const newIndex = module.blocks.findIndex((b) => b.id === over.id)
      reorderBlocks(arrayMove(module.blocks, oldIndex, newIndex))
    }
  }

  function openSlash(afterId: string | null, ref?: HTMLElement | null) {
    setSlashAfterId(afterId ?? '__end__')
    const rect = ref?.getBoundingClientRect() ?? null
    setSlashAnchor(rect)
  }

  function closeSlash() {
    setSlashAfterId(null)
    setSlashAnchor(null)
  }

  function handleSlashSelect(type: BlockType) {
    const afterId = slashAfterId === '__end__' || slashAfterId === '__empty__' ? undefined : slashAfterId ?? undefined
    addBlock(type, afterId)
    closeSlash()
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 40px 96px' }}>

        {/* Module header */}
        <div style={{ marginBottom: 40, paddingBottom: 32, borderBottom: '1px solid var(--border)' }}>
          <input
            value={module.title}
            onChange={(e) => useModuleStore.getState().setTitle(e.target.value)}
            style={{
              display: 'block', width: '100%', background: 'transparent',
              fontSize: 36, fontWeight: 700, color: 'var(--text)',
              border: 'none', outline: 'none', marginBottom: 10, lineHeight: 1.2,
            }}
            placeholder="Module title..."
          />
          <input
            value={module.description}
            onChange={(e) => useModuleStore.getState().setDescription(e.target.value)}
            style={{
              display: 'block', width: '100%', background: 'transparent',
              fontSize: 15, color: 'var(--text-muted)',
              border: 'none', outline: 'none',
            }}
            placeholder="Short description of this module..."
          />
        </div>

        {/* Blocks */}
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={module.blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {module.blocks.map((block) => (
                <BlockCard
                  key={block.id}
                  block={block}
                  isSelected={selectedBlockId === block.id}
                  onSelect={() => selectBlock(block.id)}
                  onAddAfter={(ref) => openSlash(block.id, ref)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {/* Empty state */}
        {module.blocks.length === 0 && (
          <div
            onClick={(e) => openSlash('__empty__', e.currentTarget as HTMLElement)}
            style={{
              height: 180, marginTop: 16, borderRadius: 16,
              border: '2px dashed var(--border)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 10,
              cursor: 'pointer', transition: 'border-color 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 12, background: 'var(--surface2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, color: 'var(--text-muted)',
            }}>+</div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>
              Click to add your first block — or type <kbd style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 4, padding: '1px 5px', fontSize: 11,
              }}>/</kbd> in a text block
            </p>
          </div>
        )}

        {/* Add block at end */}
        {module.blocks.length > 0 && (
          <button
            ref={addBtnRef}
            onClick={() => openSlash('__end__', addBtnRef.current)}
            style={{
              display: 'block', width: '100%', marginTop: 24,
              padding: '14px 0', borderRadius: 14,
              border: '1.5px dashed var(--border)',
              background: 'transparent', color: 'var(--text-muted)',
              fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'
              e.currentTarget.style.color = 'var(--text)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            + Add Block
          </button>
        )}
      </div>

      {slashAfterId !== null && (
        <SlashMenu
          query=""
          anchorRect={slashAnchor}
          onSelect={handleSlashSelect}
          onClose={closeSlash}
        />
      )}
    </div>
  )
}
