import styled from '@emotion/native'
import { Image } from 'expo-image'

export const List = styled.View(({ theme }) => ({
  gap: theme.space[4],
  padding: theme.space[5],
}))

export const Photo = styled(Image)(({ theme }) => ({
  alignSelf: 'stretch',
  aspectRatio: 16 / 9,
  marginBottom: theme.space[2],
  borderRadius: theme.radius.md,
}))

export const Header = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.space[2],
}))

export const Badge = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[1],
  paddingHorizontal: theme.space[2],
  paddingVertical: theme.space[1],
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.bg.info,
}))
