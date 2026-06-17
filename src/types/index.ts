export type BlockType =
  | 'heading'
  | 'text'
  | 'quiz'
  | 'calculator'
  | 'callout'
  | 'divider'
  | 'image'
  | 'video'
  | 'keyterm'
  | 'badge'
  | 'progress'
  | 'tip'

export interface HeadingBlockData {
  content: string
  level: 1 | 2 | 3
}

export interface TextBlockData {
  content: string
}

export interface QuizOption {
  id: string
  text: string
}

export interface QuizBlockData {
  question: string
  options: QuizOption[]
  correctId: string
  explanation: string
}

export interface CalculatorBlockData {
  type: 'emi' | 'sip' | 'compound' | 'fd'
}

export interface CalloutBlockData {
  content: string
  variant: 'info' | 'warning' | 'success' | 'danger'
}

export interface KeyTermBlockData {
  term: string
  definition: string
}

export interface BadgeBlockData {
  title: string
  description: string
  icon: string
}

export interface ProgressBlockData {
  label: string
  value: number
  max: number
  color: string
}

export interface TipBlockData {
  content: string
}

export interface ImageBlockData {
  url: string
  alt: string
  caption: string
}

export interface VideoBlockData {
  url: string
  caption: string
}

export interface DividerBlockData {}

export type BlockData =
  | HeadingBlockData
  | TextBlockData
  | QuizBlockData
  | CalculatorBlockData
  | CalloutBlockData
  | KeyTermBlockData
  | BadgeBlockData
  | ProgressBlockData
  | TipBlockData
  | ImageBlockData
  | VideoBlockData
  | DividerBlockData

export interface Block {
  id: string
  type: BlockType
  data: BlockData
}

export interface Module {
  id: string
  title: string
  description: string
  blocks: Block[]
  createdAt: number
  updatedAt: number
}

export type DevicePreview = 'desktop' | 'tablet' | 'mobile'
