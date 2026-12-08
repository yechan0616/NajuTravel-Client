import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Photo = styled(Image)<{ $size: number }>(({ theme, $size }) => ({
  width: $size,
  height: $size,
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.fill.subtle,
}))

export const Fallback = styled.View<{ $size: number }>(({ theme, $size }) => ({
  width: $size,
  height: $size,
  borderRadius: theme.radius.full,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.color.fill.subtle,
}))
