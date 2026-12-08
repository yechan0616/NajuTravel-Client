'use client'

import styled from '@emotion/styled'

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${({ theme }) => theme.color.bg.base};
  border-radius: ${({ theme }) => theme.radius.lg}px;
  overflow: hidden;
`

export const Th = styled.th`
  padding: ${({ theme }) => theme.space[3]}px ${({ theme }) => theme.space[4]}px;
  text-align: left;
  font-weight: ${({ theme }) => theme.font.weight.semibold};
  color: ${({ theme }) => theme.color.text.tertiary};
  border-bottom: 1px solid ${({ theme }) => theme.color.border.subtle};
  white-space: nowrap;
`

export const Td = styled.td`
  padding: ${({ theme }) => theme.space[3]}px ${({ theme }) => theme.space[4]}px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border.subtle};
  vertical-align: middle;
`

export const Empty = styled.td`
  padding: ${({ theme }) => theme.space[10]}px;
  text-align: center;
  color: ${({ theme }) => theme.color.text.tertiary};
`

export const Cell = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
`
