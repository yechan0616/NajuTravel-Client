import styled from '@emotion/native'
import { Image } from 'expo-image'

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
    borderRadius: theme.radius.group,
    backgroundColor: theme.color.fill.subtle,
  }),
)
