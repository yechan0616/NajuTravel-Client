import { Text } from '../Text/text.index'

import * as S from './large-title.styled'

type LargeTitleProps = {
  title: string
  eyebrow?: string
  trailing?: React.ReactNode
}

// In-content large title for screens without a navigation bar (the Fitness/News "Summary" header).
export function LargeTitle({ title, eyebrow, trailing }: LargeTitleProps) {
  return (
    <S.Wrapper>
      <S.Text>
        {eyebrow && (
          <Text variant='footnote' tone='secondary' weight='semibold'>
            {eyebrow}
          </Text>
        )}
        <Text variant='largeTitle' accessibilityRole='header'>
          {title}
        </Text>
      </S.Text>
      {trailing}
    </S.Wrapper>
  )
}
