import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Scroll = styled.ScrollView(({ theme }) => ({
  flexGrow: 0,
  marginHorizontal: -theme.space[5],
  paddingHorizontal: theme.space[5],
}))

export const Item = styled.Pressable<{ $width: number }>(({ theme, $width }) => ({
  width: $width,
  marginRight: theme.space[3],
}))

export const Photo = styled(Image)<{ $width: number; $height: number }>(
  ({ theme, $width, $height }) => ({
    width: $width,
    height: $height,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.fill.subtle,
  }),
)
