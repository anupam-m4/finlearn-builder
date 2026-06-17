import type { ImageBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { ImageIcon } from 'lucide-react'

interface Props { id: string; data: ImageBlockData; preview?: boolean }

export function ImageBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)

  if (preview) {
    return data.url ? (
      <figure className="space-y-2">
        <img src={data.url} alt={data.alt} className="w-full rounded-lg object-cover max-h-80" />
        {data.caption && <figcaption className="text-xs text-center text-(--text-muted)">{data.caption}</figcaption>}
      </figure>
    ) : null
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          value={data.url}
          onChange={(e) => updateBlock(id, { url: e.target.value })}
          className="flex-1 bg-(--surface2) border border-(--border) rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
          placeholder="Image URL..."
        />
      </div>
      {data.url ? (
        <img src={data.url} alt={data.alt} className="w-full rounded-lg object-cover max-h-48" />
      ) : (
        <div className="h-32 rounded-lg border-2 border-dashed border-(--border) flex items-center justify-center">
          <div className="text-center text-(--text-muted)">
            <ImageIcon size={24} className="mx-auto mb-1" />
            <p className="text-xs">Paste image URL above</p>
          </div>
        </div>
      )}
      <input
        value={data.caption}
        onChange={(e) => updateBlock(id, { caption: e.target.value })}
        className="w-full bg-transparent text-xs text-(--text-muted) outline-none text-center placeholder:text-(--text-muted)/50"
        placeholder="Caption (optional)"
      />
    </div>
  )
}
