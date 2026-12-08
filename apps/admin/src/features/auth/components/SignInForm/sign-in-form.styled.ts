'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]}px;
  width: ${({ theme }) => theme.size.adminSidebar * 1.5}px;
  margin: ${({ theme }) => theme.space[16] * 2}px auto;
  padding: ${({ theme }) => theme.space[8]}px;
  background: ${({ theme }) => theme.color.bg.base};
  border-radius: ${({ theme }) => theme.radius.lg}px;
`

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.font.size.title2}px;
  line-height: ${({ theme }) => theme.font.lineHeight.title2}px;
  font-weight: ${({ theme }) => theme.font.weight.semibold};
`
