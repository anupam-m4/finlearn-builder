import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import type { TextBlockData, BlockType } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { Bold, Italic, List, ListOrdered } from 'lucide-react'
import { useState, useRef, useCallback } from 'react'
import { SlashMenu } from '../editor/SlashMenu'

interface Props {
  id: string
  data: TextBlockData
  preview?: boolean
}

export function TextBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const addBlock = useModuleStore((s) => s.addBlock)

  const [slashQuery, setSlashQuery] = useState<string | null>(null)
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null)
  const editorRef = useRef<HTMLDivElement>(null)

  const closeSlash = useCallback(() => {
    setSlashQuery(null)
    setAnchorRect(null)
  }, [])

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Type '/' for commands or start writing..." }),
    ],
    content: data.content,
    editable: !preview,
    onUpdate: ({ editor }) => {
      updateBlock(id, { content: editor.getHTML() })

      const { from } = editor.state.selection
      const textBefore = editor.state.doc.textBetween(0, from)
      const slashIdx = textBefore.lastIndexOf('/')

      if (slashIdx !== -1) {
        const charBefore = textBefore[slashIdx - 1]
        if (slashIdx === 0 || charBefore === ' ' || charBefore === '\n') {
          const query = textBefore.slice(slashIdx + 1)
          if (!query.includes(' ')) {
            setSlashQuery(query)
            const domSel = window.getSelection()
            if (domSel && domSel.rangeCount > 0) {
              setAnchorRect(domSel.getRangeAt(0).getBoundingClientRect())
            }
            return
          }
        }
      }
      closeSlash()
    },
    onBlur: () => {
      setTimeout(closeSlash, 150)
    },
  })

  const handleSlashSelect = useCallback((type: BlockType) => {
    if (editor) {
      const { from } = editor.state.selection
      const textBefore = editor.state.doc.textBetween(0, from)
      const slashIdx = textBefore.lastIndexOf('/')
      if (slashIdx !== -1) {
        editor.commands.deleteRange({ from: slashIdx + 1, to: from })
      }
    }
    addBlock(type, id)
    closeSlash()
  }, [editor, slashQuery, id, addBlock, closeSlash])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === '/') {
      setTimeout(() => {
        const domSel = window.getSelection()
        if (domSel && domSel.rangeCount > 0) {
          setAnchorRect(domSel.getRangeAt(0).getBoundingClientRect())
          setSlashQuery('')
        }
      }, 10)
    }
    if (e.key === 'Escape') closeSlash()
  }, [closeSlash])

  if (preview) {
    return (
      <div
        className="prose prose-invert max-w-none leading-relaxed"
        style={{ color: 'var(--text)' }}
        dangerouslySetInnerHTML={{ __html: data.content }}
      />
    )
  }

  return (
    <div ref={editorRef}>
      {editor && (
        <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
          {[
            { icon: <Bold size={13} />, action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold'), title: 'Bold' },
            { icon: <Italic size={13} />, action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic'), title: 'Italic' },
            { icon: <List size={13} />, action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive('bulletList'), title: 'Bullet list' },
            { icon: <ListOrdered size={13} />, action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive('orderedList'), title: 'Ordered list' },
          ].map((btn, i) => (
            <button
              key={i}
              title={btn.title}
              onMouseDown={(e) => { e.preventDefault(); btn.action() }}
              style={{
                padding: '4px 6px', borderRadius: 6, border: 'none', cursor: 'pointer',
                background: btn.active ? '#6366f1' : 'var(--surface2)',
                color: btn.active ? 'white' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              {btn.icon}
            </button>
          ))}
        </div>
      )}

      <div onKeyDown={handleKeyDown}>
        <EditorContent editor={editor} style={{ color: 'var(--text)', minHeight: 40 }} />
      </div>

      {slashQuery !== null && (
        <SlashMenu
          query={slashQuery}
          anchorRect={anchorRect}
          onSelect={handleSlashSelect}
          onClose={closeSlash}
        />
      )}
    </div>
  )
}
