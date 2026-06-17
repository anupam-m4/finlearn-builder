import type { Block } from '../../types/index'
import { HeadingBlock } from './HeadingBlock'
import { TextBlock } from './TextBlock'
import { QuizBlock } from './QuizBlock'
import { CalculatorBlock } from './CalculatorBlock'
import { CalloutBlock } from './CalloutBlock'
import { KeyTermBlock } from './KeyTermBlock'
import { BadgeBlock } from './BadgeBlock'
import { ProgressBlock } from './ProgressBlock'
import { TipBlock } from './TipBlock'
import { DividerBlock } from './DividerBlock'
import { ImageBlock } from './ImageBlock'
import { VideoBlock } from './VideoBlock'

interface Props {
  block: Block
  preview?: boolean
}

export function BlockRenderer({ block, preview }: Props) {
  const props = { id: block.id, data: block.data as never, preview }

  switch (block.type) {
    case 'heading': return <HeadingBlock {...props} />
    case 'text': return <TextBlock {...props} />
    case 'quiz': return <QuizBlock {...props} />
    case 'calculator': return <CalculatorBlock {...props} />
    case 'callout': return <CalloutBlock {...props} />
    case 'keyterm': return <KeyTermBlock {...props} />
    case 'badge': return <BadgeBlock {...props} />
    case 'progress': return <ProgressBlock {...props} />
    case 'tip': return <TipBlock {...props} />
    case 'divider': return <DividerBlock />
    case 'image': return <ImageBlock {...props} />
    case 'video': return <VideoBlock {...props} />
    default: return null
  }
}
