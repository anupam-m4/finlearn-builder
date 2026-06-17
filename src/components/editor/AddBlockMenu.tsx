import { motion, AnimatePresence } from 'framer-motion'
import type { BlockType } from '../../types/index'
import {
  Type, AlignLeft, HelpCircle, Calculator, Info, Minus,
  Image, BookOpen, Award, BarChart2, Lightbulb
} from 'lucide-react'

interface Props {
  onSelect: (type: BlockType) => void
  onClose: () => void
}

const BLOCKS: { type: BlockType; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
  { type: 'heading', label: 'Heading', desc: 'H1, H2 or H3', icon: <Type size={16} />, color: 'text-white' },
  { type: 'text', label: 'Text', desc: 'Rich text with formatting', icon: <AlignLeft size={16} />, color: 'text-blue-400' },
  { type: 'quiz', label: 'Quiz', desc: 'MCQ with explanation', icon: <HelpCircle size={16} />, color: 'text-purple-400' },
  { type: 'calculator', label: 'Calculator', desc: 'EMI / SIP / Compound', icon: <Calculator size={16} />, color: 'text-green-400' },
  { type: 'callout', label: 'Callout', desc: 'Info, warning, success', icon: <Info size={16} />, color: 'text-yellow-400' },
  { type: 'tip', label: 'Tip', desc: 'Pro tip or insight', icon: <Lightbulb size={16} />, color: 'text-yellow-300' },
  { type: 'keyterm', label: 'Key Term', desc: 'Term + definition', icon: <BookOpen size={16} />, color: 'text-indigo-400' },
  { type: 'badge', label: 'Badge', desc: 'Achievement badge', icon: <Award size={16} />, color: 'text-orange-400' },
  { type: 'progress', label: 'Progress', desc: 'Progress tracker', icon: <BarChart2 size={16} />, color: 'text-indigo-400' },
  { type: 'image', label: 'Image', desc: 'Image with caption', icon: <Image size={16} />, color: 'text-pink-400' },
  { type: 'divider', label: 'Divider', desc: 'Horizontal separator', icon: <Minus size={16} />, color: 'text-(--text-muted)' },
]

export function AddBlockMenu({ onSelect, onClose }: Props) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 8 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-(--surface) border border-(--border) rounded-2xl shadow-2xl w-80 p-2 max-h-[70vh] overflow-y-auto"
        >
          <p className="text-xs text-(--text-muted) font-medium px-3 py-2 uppercase tracking-wider">Insert Block</p>
          <div className="grid grid-cols-1 gap-0.5">
            {BLOCKS.map((b) => (
              <button
                key={b.type}
                onClick={() => onSelect(b.type)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-(--surface2) transition-colors text-left group cursor-pointer"
              >
                <div className={`${b.color} shrink-0`}>{b.icon}</div>
                <div>
                  <div className="text-sm text-white font-medium">{b.label}</div>
                  <div className="text-xs text-(--text-muted)">{b.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
