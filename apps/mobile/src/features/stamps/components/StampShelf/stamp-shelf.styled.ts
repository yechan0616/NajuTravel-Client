import styled from '@emotion/native'
import { Image } from 'expo-image'

import type { AppTheme } from '@naju/theme'

export const Scroll = styled.ScrollView({
  flexGrow: 0,
})

export const scrollContent = (theme: AppTheme) => ({
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
})

export const Item = styled.Pressable(({ theme }) => ({
  width: theme.size.shelf.width,
  gap: theme.space[0.5],
}))

export const Media = styled.View(({ theme }) => ({
  marginBottom: theme.space[1],
}))

export const Photo = styled(Image)(({ theme }) => ({
  width: theme.size.shelf.width,
  height: theme.size.shelf.height,
  borderRadius: theme.radius.media,
  backgroundColor: theme.color.fill.subtle,
}))

export const Placeholder = styled.View(({ theme }) => ({
  width: theme.size.shelf.width,
  height: theme.size.shelf.height,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.media,
  backgroundColor: theme.color.fill.subtle,
}))

export const Badge = styled.View(({ theme }) => ({
  position: 'absolute',
  left: theme.space[2],
  bottom: theme.space[2],
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[1],
  paddingHorizontal: theme.space[2],
  paddingVertical: theme.space[0.5],
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.accent.green,
}))
