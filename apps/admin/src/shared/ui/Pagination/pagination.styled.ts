'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[3]}px;
  margin-top: ${({ theme }) => theme.space[6]}px;
  color: ${({ theme }) => theme.color.text.secondary};
`
