import { Lightbulb } from 'lucide-react'
import type { TipBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'

interface Props { id: string; data: TipBlockData; preview?: boolean }

export function TipBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  return (
    <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-4 flex gap-3">
      <Lightbulb size={18} className="text-yellow-400 shrink-0 mt-0.5" />
      {preview ? (
        <p className="text-sm text-yellow-300">{data.content}</p>
      ) : (
        <textarea
          value={data.content}
          onChange={(e) => updateBlock(id, { content: e.target.value })}
          rows={2}
          className="flex-1 bg-transparent text-sm text-yellow-300 outline-none resize-none placeholder:text-yellow-500/40"
          placeholder="Enter a tip or pro-tip..."
        />
      )}
    </div>
  )
}
