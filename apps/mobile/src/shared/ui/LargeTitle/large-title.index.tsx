import { Text } from '../Text/text.index'

import * as S from './large-title.styled'

type LargeTitleProps = {
  title: string
  trailing?: React.ReactNode
}

// In-content large title for screens without a navigation bar.
export function LargeTitle({ title, trailing }: LargeTitleProps) {
  return (
    <S.Wrapper>
      <S.Title>
        <Text variant='largeTitle' accessibilityRole='header' numberOfLines={1}>
          {title}
        </Text>
      </S.Title>
      {trailing}
    </S.Wrapper>
  )
}
