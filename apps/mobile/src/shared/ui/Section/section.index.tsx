import { Text } from '../Text/text.index'

import * as S from './section.styled'

type SectionProps = {
  title?: string
  children: React.ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <S.Section>
      {title && (
        <Text variant='title3' accessibilityRole='header'>
          {title}
        </Text>
      )}
      {children}
    </S.Section>
  )
}
