'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]}px;
  margin-bottom: ${({ theme }) => theme.space[6]}px;
`

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]}px;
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

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[2]}px;
`
