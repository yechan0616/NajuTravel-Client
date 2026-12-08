'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[8]}px;
  align-items: flex-start;
`

export const Sheet = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]}px;
  width: ${({ theme }) => theme.size.adminSidebar * 1.5}px;
  padding: ${({ theme }) => theme.space[8]}px;
  background: ${({ theme }) => theme.color.bg.base};
  border-radius: ${({ theme }) => theme.radius.lg}px;

  @media print {
    width: 100%;
    border-radius: 0;
  }
`

export const Code = styled.div`
  width: 100%;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }
`

export const Name = styled.p`
  font-size: ${({ theme }) => theme.font.size.title2}px;
  line-height: ${({ theme }) => theme.font.lineHeight.title2}px;
  font-weight: ${({ theme }) => theme.font.weight.semibold};
`

export const Address = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
`

export const Side = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]}px;

  @media print {
    display: none;
  }
`

export const Hint = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
`

export const Payload = styled.code`
  padding: ${({ theme }) => theme.space[2]}px ${({ theme }) => theme.space[3]}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  background: ${({ theme }) => theme.color.fill.subtle};
  font-size: ${({ theme }) => theme.font.size.caption}px;
  word-break: break-all;
`

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[2]}px;
`
