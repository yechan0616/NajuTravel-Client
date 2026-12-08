import type { TextProps as NativeTextProps } from 'react-native'

import * as S from './text.styled'

type TextProps = NativeTextProps & {
  variant?: S.TextVariant
  tone?: S.TextTone
  weight?: S.TextWeight
  isCentered?: boolean
}

const DEFAULT_WEIGHT: Partial<Record<S.TextVariant, S.TextWeight>> = {
  largeTitle: 'bold',
  display: 'bold',
  title1: 'bold',
  title2: 'bold',
  title3: 'semibold',
  headline: 'semibold',
}

export function Text({
  variant = 'body',
  tone = 'primary',
  weight,
  isCentered = false,
  ...props
}: TextProps) {
  return (
    <S.Text
      $variant={variant}
      $tone={tone}
      $weight={weight ?? DEFAULT_WEIGHT[variant] ?? 'regular'}
      $isCentered={isCentered}
      {...props}
    />
  )
}
