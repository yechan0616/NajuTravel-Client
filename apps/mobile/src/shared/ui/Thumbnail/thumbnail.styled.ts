import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Photo = styled(Image)<{ $size: number }>(({ theme, $size }) => ({
  width: $size,
  height: $size,
  borderRadius: theme.radius.thumbnail,
  backgroundColor: theme.color.fill.subtle,
}))

export const Placeholder = styled.View<{ $size: number }>(({ theme, $size }) => ({
  width: $size,
  height: $size,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.thumbnail,
  backgroundColor: theme.color.fill.subtle,
}))
