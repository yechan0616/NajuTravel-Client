'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]}px;
  padding: ${({ theme }) => theme.space[16]}px ${({ theme }) => theme.space[6]}px;
  color: ${({ theme }) => theme.color.text.secondary};
`
