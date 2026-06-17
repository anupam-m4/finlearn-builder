import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Plus } from 'lucide-react'
import type { Block } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { BlockRenderer } from '../blocks/BlockRenderer'
import { motion } from 'framer-motion'

interface Props {
  block: Block
  isSelected: boolean
  onSelect: () => void
  onAddAfter: (ref: HTMLElement) => void
}

export function BlockCard({ block, isSelected, onSelect, onAddAfter }: Props) {
  const removeBlock = useModuleStore((s) => s.removeBlock)
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="group relative">
      <motion.div
        layout
        onClick={onSelect}
        style={{
          position: 'relative',
          borderRadius: 16,
          border: isSelected ? '1.5px solid rgba(99,102,241,0.5)' : '1px solid var(--border)',
          background: isSelected ? 'var(--surface2)' : 'var(--surface)',
          boxShadow: isSelected ? '0 8px 32px rgba(99,102,241,0.08)' : undefined,
          cursor: 'pointer',
          transition: 'border-color 0.15s, background 0.15s, box-shadow 0.15s',
        }}
      >
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          style={{
            position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)',
            padding: 6, borderRadius: 8, cursor: 'grab',
            color: 'var(--text-muted)',
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-(--text) hover:bg-(--surface2)"
        >
          <GripVertical size={14} />
        </div>

        {/* Type badge + delete */}
        <div
          style={{ position: 'absolute', top: 12, right: 12, display: 'flex', alignItems: 'center', gap: 6 }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <span style={{
            fontSize: 10, color: 'var(--text-muted)', background: 'var(--surface2)',
            border: '1px solid var(--border)', padding: '2px 8px',
            borderRadius: 999, textTransform: 'capitalize', letterSpacing: '0.03em',
          }}>
            {block.type}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); removeBlock(block.id) }}
            style={{ padding: 4, borderRadius: 6, border: 'none', background: 'transparent', cursor: 'pointer' }}
            className="text-(--text-muted) hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>

        {/* Block content */}
        <div style={{ padding: '20px 24px 20px 40px' }}>
          <BlockRenderer block={block} />
        </div>
      </motion.div>

      {/* Add between blocks */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); onAddAfter(e.currentTarget) }}
          style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 11, padding: '2px 10px', borderRadius: 999,
            background: 'var(--surface2)', border: '1px solid var(--border)',
            color: 'var(--text-muted)', cursor: 'pointer',
          }}
          className="hover:text-white hover:border-indigo-500/50 transition-all"
        >
          <Plus size={10} /> Add
        </button>
      </div>
    </div>
  )
}
