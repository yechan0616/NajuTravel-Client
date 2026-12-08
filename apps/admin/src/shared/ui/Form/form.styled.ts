'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[5]}px;
  max-width: ${({ theme }) => theme.size.adminContent / 2}px;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.space[4]}px;
`

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]}px;
`

export const Label = styled.span`
  font-weight: ${({ theme }) => theme.font.weight.semibold};
`

export const Hint = styled.span`
  font-size: ${({ theme }) => theme.font.size.caption}px;
  line-height: ${({ theme }) => theme.font.lineHeight.caption}px;
  color: ${({ theme }) => theme.color.text.tertiary};
`

export const FieldError = styled.span`
  font-size: ${({ theme }) => theme.font.size.caption}px;
  color: ${({ theme }) => theme.color.status.danger};
`

const control = ({ theme }: { theme: Theme }) => css`
  width: 100%;
  padding: ${theme.space[2]}px ${theme.space[3]}px;
  border: 1px solid ${theme.color.border.subtle};
  border-radius: ${theme.radius.md}px;
  background: ${theme.color.bg.base};

  &[aria-invalid='true'] {
    border-color: ${theme.color.status.danger};
  }
`

export const Input = styled.input(control)

export const TextArea = styled.textarea`
  ${control};
  min-height: ${({ theme }) => theme.space[16] * 2}px;
  resize: vertical;
`

export const Select = styled.select(control)

export const CheckboxLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
`

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[2]}px;
`

export const Alert = styled.p`
  padding: ${({ theme }) => theme.space[3]}px ${({ theme }) => theme.space[4]}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  background: ${({ theme }) => theme.color.fill.subtle};
  color: ${({ theme }) => theme.color.status.danger};
`
