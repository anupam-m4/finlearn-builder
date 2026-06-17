import { Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import type { CalloutBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'

interface Props { id: string; data: CalloutBlockData; preview?: boolean }

const VARIANTS = {
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
  warning: { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
  success: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30' },
  danger: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
}

export function CalloutBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const { icon: Icon, color, bg } = VARIANTS[data.variant]

  return (
    <div className={`rounded-lg border p-4 ${bg}`}>
      {!preview && (
        <div className="flex gap-1 mb-2">
          {(Object.keys(VARIANTS) as Array<keyof typeof VARIANTS>).map((v) => (
            <button
              key={v}
              onClick={() => updateBlock(id, { variant: v })}
              className={`text-xs px-2 py-0.5 rounded capitalize transition-colors ${
                data.variant === v ? 'bg-white/10 text-white' : 'text-(--text-muted) hover:text-white'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      )}
      <div className="flex gap-3 items-start">
        <Icon size={18} className={`${color} shrink-0 mt-0.5`} />
        {preview ? (
          <p className={`text-sm ${color}`}>{data.content}</p>
        ) : (
          <textarea
            value={data.content}
            onChange={(e) => updateBlock(id, { content: e.target.value })}
            rows={2}
            className={`flex-1 bg-transparent outline-none text-sm resize-none ${color} placeholder:text-current/40`}
            placeholder="Enter callout text..."
          />
        )}
      </div>
    </div>
  )
}
