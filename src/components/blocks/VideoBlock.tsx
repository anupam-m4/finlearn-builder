import type { VideoBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { Video } from 'lucide-react'

interface Props { id: string; data: VideoBlockData; preview?: boolean }

function getEmbedUrl(url: string): string | null {
  if (!url) return null
  // YouTube
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`
  // Already an embed URL
  if (url.includes('youtube.com/embed/') || url.includes('player.vimeo.com')) return url
  return null
}

export function VideoBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const embedUrl = getEmbedUrl(data.url)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {!preview && (
        <input
          value={data.url}
          onChange={(e) => updateBlock(id, { url: e.target.value })}
          placeholder="Paste YouTube URL (e.g. https://youtube.com/watch?v=...)"
          style={{
            width: '100%', background: 'var(--surface2)',
            border: '1px solid var(--border)', borderRadius: 8,
            padding: '8px 12px', color: 'var(--text)', fontSize: 13,
            outline: 'none',
          }}
        />
      )}

      {embedUrl ? (
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 10, overflow: 'hidden', background: '#000' }}>
          <iframe
            src={embedUrl}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={data.caption || 'Video'}
          />
        </div>
      ) : (
        <div style={{
          height: 120, borderRadius: 10, border: '2px dashed var(--border)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: 8, color: 'var(--text-muted)',
        }}>
          <Video size={24} />
          <span style={{ fontSize: 12 }}>
            {preview ? 'No video URL set' : 'Paste a YouTube URL above'}
          </span>
        </div>
      )}

      {!preview && (
        <input
          value={data.caption}
          onChange={(e) => updateBlock(id, { caption: e.target.value })}
          placeholder="Caption (optional)"
          style={{
            width: '100%', background: 'transparent', border: 'none',
            color: 'var(--text-muted)', fontSize: 12, outline: 'none', textAlign: 'center',
          }}
        />
      )}
      {preview && data.caption && (
        <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>{data.caption}</p>
      )}
    </div>
  )
}
