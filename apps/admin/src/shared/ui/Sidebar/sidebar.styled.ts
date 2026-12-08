'use client'

import styled from '@emotion/styled'
import Link from 'next/link'

export const Wrapper = styled.nav`
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]}px;
  width: ${({ theme }) => theme.size.adminSidebar}px;
  height: 100vh;
  padding: ${({ theme }) => theme.space[6]}px ${({ theme }) => theme.space[4]}px;
  background: ${({ theme }) => theme.color.bg.base};
  border-right: 1px solid ${({ theme }) => theme.color.border.subtle};
`

export const Brand = styled.strong`
  padding: 0 ${({ theme }) => theme.space[3]}px;
  font-size: ${({ theme }) => theme.font.size.title3}px;
  color: ${({ theme }) => theme.color.brand.primary};
`

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]}px;
  list-style: none;
`

export const Item = styled(Link)<{ $isActive: boolean }>`
  display: block;
  padding: ${({ theme }) => theme.space[2]}px ${({ theme }) => theme.space[3]}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  font-weight: ${({ theme, $isActive }) => ($isActive ? theme.font.weight.semibold : theme.font.weight.regular)};
  background: ${({ theme, $isActive }) => ($isActive ? theme.color.bg.info : 'transparent')};
  color: ${({ theme, $isActive }) => ($isActive ? theme.color.brand.primary : theme.color.text.secondary)};
`

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]}px;
  margin-top: auto;
  padding: 0 ${({ theme }) => theme.space[3]}px;
  font-size: ${({ theme }) => theme.font.size.caption}px;
  color: ${({ theme }) => theme.color.text.tertiary};
`
