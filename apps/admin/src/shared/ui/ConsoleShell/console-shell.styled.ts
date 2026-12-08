'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
`

export const Main = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.space[10]}px ${({ theme }) => theme.space[8]}px;
`

export const Content = styled.div`
  max-width: ${({ theme }) => theme.size.adminContent}px;
`
