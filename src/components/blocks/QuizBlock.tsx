import { useState } from 'react'
import type { QuizBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { CheckCircle, XCircle } from 'lucide-react'

interface Props {
  id: string
  data: QuizBlockData
  preview?: boolean
}

export function QuizBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)
  const [selected, setSelected] = useState<string | null>(null)

  if (preview) {
    const answered = selected !== null
    return (
      <div className="rounded-xl border border-(--border) bg-(--surface) p-5 space-y-4">
        <p className="font-semibold text-white text-base">{data.question}</p>
        <div className="space-y-2">
          {data.options.map((opt) => {
            const isCorrect = opt.id === data.correctId
            const isSelected = opt.id === selected
            let cls = 'border border-(--border) bg-(--surface2) text-(--text)'
            if (answered && isSelected && isCorrect) cls = 'border-green-500 bg-green-500/10 text-green-400'
            if (answered && isSelected && !isCorrect) cls = 'border-red-500 bg-red-500/10 text-red-400'
            if (answered && !isSelected && isCorrect) cls = 'border-green-500/50 bg-green-500/5 text-green-400/60'
            return (
              <button
                key={opt.id}
                onClick={() => !answered && setSelected(opt.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center justify-between ${cls} ${!answered ? 'hover:border-indigo-500 cursor-pointer' : 'cursor-default'}`}
              >
                <span>{opt.text}</span>
                {answered && isCorrect && <CheckCircle size={16} className="text-green-400 shrink-0" />}
                {answered && isSelected && !isCorrect && <XCircle size={16} className="text-red-400 shrink-0" />}
              </button>
            )
          })}
        </div>
        {answered && (
          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-3 text-sm text-indigo-300">
            {data.explanation}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-(--text-muted) mb-1 block">Question</label>
        <input
          value={data.question}
          onChange={(e) => updateBlock(id, { question: e.target.value })}
          className="w-full bg-(--surface2) border border-(--border) rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-indigo-500 transition-colors"
          placeholder="Enter your question..."
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs text-(--text-muted) block">Options (click radio to set correct)</label>
        {data.options.map((opt, i) => (
          <div key={opt.id} className="flex items-center gap-2">
            <button
              onClick={() => updateBlock(id, { correctId: opt.id })}
              className={`w-4 h-4 rounded-full border-2 shrink-0 transition-colors cursor-pointer ${
                data.correctId === opt.id ? 'border-green-500 bg-green-500' : 'border-(--border)'
              }`}
            />
            <input
              value={opt.text}
              onChange={(e) => {
                const options = data.options.map((o) => (o.id === opt.id ? { ...o, text: e.target.value } : o))
                updateBlock(id, { options })
              }}
              className="flex-1 bg-(--surface2) border border-(--border) rounded-lg px-3 py-1.5 text-sm text-white outline-none focus:border-indigo-500 transition-colors"
              placeholder={`Option ${String.fromCharCode(65 + i)}`}
            />
          </div>
        ))}
      </div>
      <div>
        <label className="text-xs text-(--text-muted) mb-1 block">Explanation</label>
        <textarea
          value={data.explanation}
          onChange={(e) => updateBlock(id, { explanation: e.target.value })}
          rows={2}
          className="w-full bg-(--surface2) border border-(--border) rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 transition-colors resize-none"
          placeholder="Explain the correct answer..."
        />
      </div>
    </div>
  )
}
