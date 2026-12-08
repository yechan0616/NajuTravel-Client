'use client'

import styled from '@emotion/styled'

export const Form = styled.form`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
`

export const Error = styled.span`
  font-size: ${({ theme }) => theme.font.size.caption}px;
  color: ${({ theme }) => theme.color.status.danger};
`
