import { Text } from '../Text/text.index'

import * as S from './section.styled'

type SectionProps = {
  title?: string
  action?: React.ReactNode
  children: React.ReactNode
}

// A titled block of free-form content (cards, carousels); use ListSection for rows.
export function Section({ title, action, children }: SectionProps) {
  return (
    <S.Section>
      {title && (
        <S.Header>
          <Text variant='title3' accessibilityRole='header'>
            {title}
          </Text>
          {action}
        </S.Header>
      )}
      {children}
    </S.Section>
  )
}
