'use client'

import styled from '@emotion/styled'

export const Badge = styled.span<{ $isOn: boolean }>`
  display: inline-block;
  padding: 0 ${({ theme }) => theme.space[2]}px;
  border-radius: ${({ theme }) => theme.radius.full}px;
  font-size: ${({ theme }) => theme.font.size.caption}px;
  line-height: ${({ theme }) => theme.font.lineHeight.caption + theme.space[1]}px;
  background: ${({ theme, $isOn }) => ($isOn ? theme.color.bg.info : theme.color.fill.subtle)};
  color: ${({ theme, $isOn }) => ($isOn ? theme.color.brand.primary : theme.color.text.tertiary)};
  white-space: nowrap;
`
