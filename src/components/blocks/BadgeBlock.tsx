import { motion } from 'framer-motion'
import type { BadgeBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'

interface Props { id: string; data: BadgeBlockData; preview?: boolean }

export function BadgeBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)

  return (
    <div className="flex items-center gap-4 rounded-xl border border-(--border) bg-gradient-to-r from-indigo-500/10 to-purple-500/5 p-4">
      <motion.div
        whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.1 }}
        transition={{ duration: 0.4 }}
        className="text-4xl select-none cursor-default"
      >
        {preview ? data.icon : (
          <input
            value={data.icon}
            onChange={(e) => updateBlock(id, { icon: e.target.value })}
            className="w-14 text-4xl bg-transparent outline-none text-center"
          />
        )}
      </motion.div>
      <div className="flex-1">
        {preview ? (
          <>
            <p className="font-semibold text-white">{data.title}</p>
            <p className="text-sm text-(--text-muted)">{data.description}</p>
          </>
        ) : (
          <div className="space-y-1">
            <input
              value={data.title}
              onChange={(e) => updateBlock(id, { title: e.target.value })}
              className="w-full bg-transparent text-white font-semibold outline-none placeholder:text-(--text-muted)"
              placeholder="Badge title..."
            />
            <input
              value={data.description}
              onChange={(e) => updateBlock(id, { description: e.target.value })}
              className="w-full bg-transparent text-sm text-(--text-muted) outline-none placeholder:text-(--text-muted)/50"
              placeholder="Badge description..."
            />
          </div>
        )}
      </div>
      <div className="text-xs text-indigo-400 font-medium bg-indigo-500/10 px-2 py-1 rounded-full">Achievement</div>
    </div>
  )
}
