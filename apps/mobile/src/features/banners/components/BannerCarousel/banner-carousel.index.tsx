import { useTheme } from '@emotion/react'
import { Linking, useWindowDimensions } from 'react-native'

import { useBanners } from '../../api/banner-queries'

import * as S from './banner-carousel.styled'

const MAX_ASPECT = 2

export function BannerCarousel() {
  const theme = useTheme()
  const { width: screenWidth } = useWindowDimensions()
  const { data: banners } = useBanners()

  if (!banners || banners.length === 0) return null

  const width = screenWidth - theme.space[5] * 2

  return (
    <S.Scroll
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={width + theme.space[3]}
      decelerationRate='fast'
    >
      {banners.map((banner) => {
        const height = width / Math.min(banner.image.width / banner.image.height, MAX_ASPECT)
        const link = banner.linkUrl
        return (
          <S.Item
            key={banner.id}
            $width={width}
            onPress={link ? () => void Linking.openURL(link) : undefined}
            disabled={!link}
            accessibilityRole={link ? 'link' : 'image'}
            accessibilityLabel={banner.title}
          >
            <S.Photo
              $width={width}
              $height={height}
              source={{ uri: banner.image.url }}
              contentFit='cover'
            />
          </S.Item>
        )
      })}
    </S.Scroll>
  )
}
