'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]}px;
  max-width: ${({ theme }) => theme.size.adminContent}px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.space[10]}px ${({ theme }) => theme.space[6]}px;
`

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.font.size.title2}px;
  line-height: ${({ theme }) => theme.font.lineHeight.title2}px;
  font-weight: ${({ theme }) => theme.font.weight.semibold};
  letter-spacing: ${({ theme }) => theme.font.letterSpacing.title2}px;
`

export const Description = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
`
