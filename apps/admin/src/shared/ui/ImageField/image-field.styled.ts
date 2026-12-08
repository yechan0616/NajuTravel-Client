'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]}px;
`

export const Label = styled.span`
  font-weight: ${({ theme }) => theme.font.weight.semibold};
`

export const Preview = styled.img`
  width: ${({ theme }) => theme.space[16] * 3}px;
  max-height: ${({ theme }) => theme.space[16] * 2}px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radius.md}px;
  border: 1px solid ${({ theme }) => theme.color.border.subtle};
`
