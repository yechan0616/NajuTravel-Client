'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import Link from 'next/link'

export type ButtonVariant = 'primary' | 'secondary' | 'danger'
export type ButtonSize = 'md' | 'sm'

type StyleProps = { $variant: ButtonVariant; $size: ButtonSize }

const tone = (theme: Theme, variant: ButtonVariant) => {
  if (variant === 'primary')
    return { bg: theme.color.brand.primary, fg: theme.color.text.inverse, border: 'transparent' }
  if (variant === 'danger')
    return { bg: 'transparent', fg: theme.color.status.danger, border: theme.color.status.danger }
  return {
    bg: theme.color.bg.base,
    fg: theme.color.text.primary,
    border: theme.color.border.subtle,
  }
}

const base = ({ theme, $variant, $size }: StyleProps & { theme: Theme }) => {
  const { bg, fg, border } = tone(theme, $variant)
  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.space[1]}px;
    height: ${$size === 'md' ? theme.size.touch : theme.size.avatar.sm}px;
    padding: 0 ${$size === 'md' ? theme.space[4] : theme.space[3]}px;
    border: 1px solid ${border};
    border-radius: ${theme.radius.md}px;
    background: ${bg};
    color: ${fg};
    font-weight: ${theme.font.weight.semibold};
    white-space: nowrap;
    cursor: pointer;

    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  `
}

export const Button = styled.button<StyleProps>(base)

export const ButtonLink = styled(Link)<StyleProps>(base)
