import { messages } from 'shared/lib/messages'

import * as S from './badge.styled'

export function VisibilityBadge({ isVisible }: { isVisible: boolean }) {
  return (
    <S.Badge $isOn={isVisible}>
      {isVisible ? messages.common.visible : messages.common.hidden}
    </S.Badge>
  )
}
