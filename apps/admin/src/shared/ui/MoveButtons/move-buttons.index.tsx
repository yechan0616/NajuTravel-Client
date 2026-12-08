import type { MoveDirection } from 'shared/lib/order'
import { messages } from 'shared/lib/messages'

import { Button } from '../Button/button.index'

import * as S from './move-buttons.styled'

type MoveButtonsProps = {
  action: (direction: MoveDirection) => Promise<void>
  isFirst: boolean
  isLast: boolean
}

export function MoveButtons({ action, isFirst, isLast }: MoveButtonsProps) {
  return (
    <S.Wrapper>
      <form action={action.bind(null, 'up')}>
        <Button type='submit' size='sm' disabled={isFirst} aria-label={messages.action.moveUp}>
          ↑
        </Button>
      </form>
      <form action={action.bind(null, 'down')}>
        <Button type='submit' size='sm' disabled={isLast} aria-label={messages.action.moveDown}>
          ↓
        </Button>
      </form>
    </S.Wrapper>
  )
}
