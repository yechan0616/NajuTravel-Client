import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Frame = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  paddingHorizontal: theme.space[5],
}))

export const Measure = styled.View({
  alignSelf: 'stretch',
})

export const Scroll = styled.ScrollView({
  flexGrow: 0,
  overflow: 'visible',
})

export const Item = styled.Pressable<{ $width: number }>(({ theme, $width }) => ({
  width: $width,
  marginRight: theme.space[3],
}))

export const Photo = styled(Image)<{ $width: number; $height: number }>(
  ({ theme, $width, $height }) => ({
    width: $width,
    height: $height,
    borderRadius: theme.radius.media,
    backgroundColor: theme.color.fill.subtle,
  }),
)
