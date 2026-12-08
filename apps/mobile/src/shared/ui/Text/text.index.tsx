import type { TextProps as NativeTextProps } from 'react-native'

import * as S from './text.styled'

type TextProps = NativeTextProps & {
  variant?: S.TextVariant
  tone?: S.TextTone
  weight?: S.TextWeight
  isCentered?: boolean
}

const HEADING_VARIANTS: S.TextVariant[] = ['display', 'title1', 'title2', 'title3']

export function Text({
  variant = 'body',
  tone = 'primary',
  weight,
  isCentered = false,
  ...props
}: TextProps) {
  const resolvedWeight = weight ?? (HEADING_VARIANTS.includes(variant) ? 'semibold' : 'regular')
  return (
    <S.Text
      $variant={variant}
      $tone={tone}
      $weight={resolvedWeight}
      $isCentered={isCentered}
      {...props}
    />
  )
}
