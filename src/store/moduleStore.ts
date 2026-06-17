import { create } from 'zustand'
import type { Block, BlockData, BlockType, Module } from '../types/index'
import { generateId } from '../lib/utils'

const DEFAULT_BLOCK_DATA: Record<BlockType, BlockData> = {
  heading: { content: 'New Heading', level: 2 },
  text: { content: '' },
  quiz: {
    question: 'What is compound interest?',
    options: [
      { id: 'a', text: 'Interest on principal only' },
      { id: 'b', text: 'Interest on principal + accumulated interest' },
      { id: 'c', text: 'A fixed monthly fee' },
      { id: 'd', text: 'None of the above' },
    ],
    correctId: 'b',
    explanation: 'Compound interest grows exponentially because it includes interest on previously earned interest.',
  },
  calculator: { type: 'emi' },
  callout: { content: 'Important information here.', variant: 'info' },
  divider: {},
  image: { url: '', alt: '', caption: '' },
  video: { url: '', caption: '' },
  keyterm: { term: 'Compound Interest', definition: 'Interest calculated on both the principal and accumulated interest.' },
  badge: { title: 'Finance Basics', description: 'Completed beginner module', icon: '🏆' },
  progress: { label: 'Module Progress', value: 3, max: 10, color: '#6366f1' },
  tip: { content: 'Start investing early to benefit from compounding.' },
}

interface HistoryEntry {
  blocks: Block[]
  title: string
  description: string
}

interface ModuleState {
  module: Module
  history: HistoryEntry[]
  historyIndex: number
  selectedBlockId: string | null
  theme: 'dark' | 'light'
  toggleTheme: () => void
  setTitle: (title: string) => void
  setDescription: (desc: string) => void
  addBlock: (type: BlockType, afterId?: string) => void
  removeBlock: (id: string) => void
  updateBlock: (id: string, data: Partial<BlockData>) => void
  reorderBlocks: (blocks: Block[]) => void
  selectBlock: (id: string | null) => void
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean
  exportJSON: () => string
  importJSON: (json: string) => void
  saveToStorage: () => void
  loadFromStorage: () => void
}

function createSnapshot(state: ModuleState): HistoryEntry {
  return {
    blocks: JSON.parse(JSON.stringify(state.module.blocks)),
    title: state.module.title,
    description: state.module.description,
  }
}

const STORAGE_KEY = 'fin-edu-module'

const initialModule: Module = {
  id: generateId(),
  title: 'Financial Education Module',
  description: 'Learn the basics of personal finance',
  blocks: [
    {
      id: generateId(),
      type: 'heading',
      data: { content: 'Welcome to Personal Finance', level: 1 },
    },
    {
      id: generateId(),
      type: 'text',
      data: { content: 'This module will help you understand key financial concepts that can transform your financial future.' },
    },
    {
      id: generateId(),
      type: 'callout',
      data: { content: 'Complete all sections to earn your Finance Basics badge!', variant: 'info' },
    },
  ],
  createdAt: Date.now(),
  updatedAt: Date.now(),
}

export const useModuleStore = create<ModuleState>((set, get) => ({
  module: initialModule,
  history: [{ blocks: initialModule.blocks, title: initialModule.title, description: initialModule.description }],
  historyIndex: 0,
  selectedBlockId: null,
  theme: 'dark',
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    document.documentElement.className = next === 'light' ? 'light' : ''
    set({ theme: next })
  },

  setTitle: (title) => {
    set((s) => ({ module: { ...s.module, title, updatedAt: Date.now() } }))
    get().saveToStorage()
  },

  setDescription: (description) => {
    set((s) => ({ module: { ...s.module, description, updatedAt: Date.now() } }))
    get().saveToStorage()
  },

  addBlock: (type, afterId) => {
    const newBlock: Block = { id: generateId(), type, data: { ...DEFAULT_BLOCK_DATA[type] } }
    set((s) => {
      const blocks = [...s.module.blocks]
      if (afterId) {
        const idx = blocks.findIndex((b) => b.id === afterId)
        blocks.splice(idx + 1, 0, newBlock)
      } else {
        blocks.push(newBlock)
      }
      const newModule = { ...s.module, blocks, updatedAt: Date.now() }
      const snap: HistoryEntry = { blocks: JSON.parse(JSON.stringify(blocks)), title: s.module.title, description: s.module.description }
      const history = [...s.history.slice(0, s.historyIndex + 1), snap].slice(-50)
      return { module: newModule, history, historyIndex: history.length - 1, selectedBlockId: newBlock.id }
    })
    get().saveToStorage()
  },

  removeBlock: (id) => {
    set((s) => {
      const blocks = s.module.blocks.filter((b) => b.id !== id)
      const snap: HistoryEntry = { blocks: JSON.parse(JSON.stringify(blocks)), title: s.module.title, description: s.module.description }
      const history = [...s.history.slice(0, s.historyIndex + 1), snap].slice(-50)
      return { module: { ...s.module, blocks, updatedAt: Date.now() }, history, historyIndex: history.length - 1, selectedBlockId: null }
    })
    get().saveToStorage()
  },

  updateBlock: (id, data) => {
    set((s) => {
      const blocks = s.module.blocks.map((b) => (b.id === id ? { ...b, data: { ...b.data, ...data } } : b))
      const snap: HistoryEntry = { blocks: JSON.parse(JSON.stringify(blocks)), title: s.module.title, description: s.module.description }
      const history = [...s.history.slice(0, s.historyIndex + 1), snap].slice(-50)
      return { module: { ...s.module, blocks, updatedAt: Date.now() }, history, historyIndex: history.length - 1 }
    })
    get().saveToStorage()
  },

  reorderBlocks: (blocks) => {
    set((s) => {
      const snap: HistoryEntry = { blocks: JSON.parse(JSON.stringify(blocks)), title: s.module.title, description: s.module.description }
      const history = [...s.history.slice(0, s.historyIndex + 1), snap].slice(-50)
      return { module: { ...s.module, blocks, updatedAt: Date.now() }, history, historyIndex: history.length - 1 }
    })
    get().saveToStorage()
  },

  selectBlock: (id) => set({ selectedBlockId: id }),

  undo: () => {
    set((s) => {
      if (s.historyIndex <= 0) return s
      const idx = s.historyIndex - 1
      const entry = s.history[idx]
      return {
        module: { ...s.module, blocks: entry.blocks, title: entry.title, description: entry.description },
        historyIndex: idx,
      }
    })
    get().saveToStorage()
  },

  redo: () => {
    set((s) => {
      if (s.historyIndex >= s.history.length - 1) return s
      const idx = s.historyIndex + 1
      const entry = s.history[idx]
      return {
        module: { ...s.module, blocks: entry.blocks, title: entry.title, description: entry.description },
        historyIndex: idx,
      }
    })
    get().saveToStorage()
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  exportJSON: () => JSON.stringify(get().module, null, 2),

  importJSON: (json) => {
    try {
      const mod = JSON.parse(json) as Module
      set({ module: mod, history: [{ blocks: mod.blocks, title: mod.title, description: mod.description }], historyIndex: 0 })
      get().saveToStorage()
    } catch {
      alert('Invalid JSON file')
    }
  },

  saveToStorage: () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(get().module))
  },

  loadFromStorage: () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const mod = JSON.parse(raw) as Module
        set({ module: mod, history: [{ blocks: mod.blocks, title: mod.title, description: mod.description }], historyIndex: 0 })
      } catch {}
    }
  },
}))

// void createSnapshot — suppress unused warning
void (createSnapshot as unknown)
