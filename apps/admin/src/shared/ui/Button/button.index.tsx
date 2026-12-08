import type Link from 'next/link'
import type { ComponentProps } from 'react'

import * as S from './button.styled'

type Variant = { variant?: S.ButtonVariant; size?: S.ButtonSize }

export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  ...props
}: Variant & ComponentProps<'button'>) {
  return <S.Button $variant={variant} $size={size} type={type} {...props} />
}

export function ButtonLink({
  variant = 'secondary',
  size = 'md',
  ...props
}: Variant & ComponentProps<typeof Link>) {
  return <S.ButtonLink $variant={variant} $size={size} {...props} />
}
