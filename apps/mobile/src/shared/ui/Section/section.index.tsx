import { useTheme } from '@emotion/react'

import { Icon } from '../Icon/icon.index'
import { Text } from '../Text/text.index'

import * as S from './section.styled'

type SectionProps = {
  title?: string
  meta?: string
  onPress?: () => void
  children: React.ReactNode
}

const CHEVRON_SIZE = 15

// A titled block of free-form content; a tappable title gets a chevron, as in Music and the App Store.
export function Section({ title, meta, onPress, children }: SectionProps) {
  const theme = useTheme()
  return (
    <S.Section>
      {title && (
        <S.Header>
          <S.Title
            onPress={onPress}
            disabled={!onPress}
            accessibilityRole={onPress ? 'link' : 'header'}
          >
            <Text variant='title3'>{title}</Text>
            {onPress && (
              <Icon
                name='chevron.right'
                size={CHEVRON_SIZE}
                color={theme.color.text.tertiary}
                weight='bold'
              />
            )}
          </S.Title>
          {meta && (
            <Text variant='subheadline' tone='secondary'>
              {meta}
            </Text>
          )}
        </S.Header>
      )}
      {children}
    </S.Section>
  )
}
