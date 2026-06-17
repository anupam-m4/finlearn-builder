import type { KeyTermBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { BookOpen } from 'lucide-react'

interface Props { id: string; data: KeyTermBlockData; preview?: boolean }

export function KeyTermBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)

  return (
    <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen size={14} className="text-indigo-400" />
        <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">Key Term</span>
      </div>
      {preview ? (
        <>
          <p className="font-semibold text-white text-base mb-1">{data.term}</p>
          <p className="text-sm text-(--text-muted)">{data.definition}</p>
        </>
      ) : (
        <div className="space-y-2">
          <input
            value={data.term}
            onChange={(e) => updateBlock(id, { term: e.target.value })}
            className="w-full bg-transparent text-white font-semibold outline-none text-base placeholder:text-(--text-muted)"
            placeholder="Term name..."
          />
          <textarea
            value={data.definition}
            onChange={(e) => updateBlock(id, { definition: e.target.value })}
            rows={2}
            className="w-full bg-transparent text-(--text-muted) text-sm outline-none resize-none placeholder:text-(--text-muted)/50"
            placeholder="Definition..."
          />
        </div>
      )}
    </div>
  )
}
