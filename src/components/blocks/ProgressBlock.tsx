import { motion } from 'framer-motion'
import type { ProgressBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'

interface Props { id: string; data: ProgressBlockData; preview?: boolean }

export function ProgressBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const pct = Math.round((data.value / data.max) * 100)

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        {preview ? (
          <span className="text-sm text-(--text)">{data.label}</span>
        ) : (
          <input
            value={data.label}
            onChange={(e) => updateBlock(id, { label: e.target.value })}
            className="bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text-muted)"
            placeholder="Label..."
          />
        )}
        <span className="text-sm font-medium text-indigo-400">{data.value}/{data.max}</span>
      </div>
      <div className="h-2.5 bg-(--surface2) rounded-full overflow-hidden border border-(--border)">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: data.color }}
        />
      </div>
      {!preview && (
        <div className="flex items-center gap-4 text-xs">
          <label className="flex items-center gap-1.5 text-(--text-muted)">
            Progress:
            <input type="number" value={data.value} min={0} max={data.max}
              onChange={(e) => updateBlock(id, { value: Number(e.target.value) })}
              className="w-12 bg-(--surface2) border border-(--border) rounded px-1 py-0.5 text-white outline-none text-center" />
            /
            <input type="number" value={data.max} min={1}
              onChange={(e) => updateBlock(id, { max: Number(e.target.value) })}
              className="w-12 bg-(--surface2) border border-(--border) rounded px-1 py-0.5 text-white outline-none text-center" />
          </label>
          <label className="flex items-center gap-1.5 text-(--text-muted)">
            Color: <input type="color" value={data.color} onChange={(e) => updateBlock(id, { color: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 cursor-pointer" />
          </label>
        </div>
      )}
    </div>
  )
}
