import { useTheme } from '@emotion/react'

import { Icon } from '../Icon/icon.index'

import * as S from './thumbnail.styled'

type ThumbnailProps = {
  url?: string | null
  size: number
}

const PLACEHOLDER_RATIO = 0.4

export function Thumbnail({ url, size }: ThumbnailProps) {
  const theme = useTheme()

  if (!url) {
    return (
      <S.Placeholder $size={size}>
        <Icon
          name='mappin.and.ellipse'
          size={size * PLACEHOLDER_RATIO}
          color={theme.color.text.tertiary}
        />
      </S.Placeholder>
    )
  }
  return <S.Photo $size={size} source={{ uri: url }} contentFit='cover' transition={150} />
}
