import { useTheme } from '@emotion/react'
import { User } from 'phosphor-react-native'

import * as S from './avatar.styled'

type AvatarProps = {
  url?: string | null
  size: 'sm' | 'md' | 'lg' | 'xl'
}

export function Avatar({ url, size }: AvatarProps) {
  const theme = useTheme()
  const dimension = theme.size.avatar[size]

  if (!url) {
    return (
      <S.Fallback $size={dimension}>
        <User size={dimension * 0.6} color={theme.color.text.tertiary} />
      </S.Fallback>
    )
  }
  return <S.Photo $size={dimension} source={{ uri: url }} contentFit='cover' transition={200} />
}
