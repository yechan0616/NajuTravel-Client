'use client'

import styled from '@emotion/styled'

export const Thumbnail = styled.img`
  display: block;
  width: ${({ theme }) => theme.space[16] * 1.5}px;
  height: ${({ theme }) => theme.space[12]}px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radius.sm}px;
`
