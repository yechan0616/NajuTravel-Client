import styled from '@emotion/native'
import { Image } from 'expo-image'

export const Photo = styled(Image)(({ theme }) => ({
  width: theme.size.thumbnail,
  height: theme.size.thumbnail,
  borderRadius: theme.radius.thumbnail,
  backgroundColor: theme.color.fill.subtle,
}))
