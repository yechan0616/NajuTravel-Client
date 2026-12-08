'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'

export const Form = styled.form`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
  margin-bottom: ${({ theme }) => theme.space[4]}px;
`

export const Label = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
  color: ${({ theme }) => theme.color.text.secondary};
`

const control = ({ theme }: { theme: Theme }) => css`
  height: ${theme.size.avatar.sm}px;
  padding: 0 ${theme.space[2]}px;
  border: 1px solid ${theme.color.border.subtle};
  border-radius: ${theme.radius.md}px;
  background: ${theme.color.bg.base};
`

export const Input = styled.input(control)

export const Select = styled.select(control)
