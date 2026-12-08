import { useTheme } from '@emotion/react'
import { useState } from 'react'
import { Linking, type LayoutChangeEvent } from 'react-native'

import { useBanners } from '../../api/banner-queries'

import * as S from './banner-carousel.styled'

const MAX_ASPECT = 2

export function BannerCarousel() {
  const theme = useTheme()
  const [width, setWidth] = useState(0)
  const { data: banners } = useBanners()

  if (!banners || banners.length === 0) return null

  // The available width, not the window: safe areas and two-column layouts make them differ.
  const handleLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)

  return (
    <S.Frame>
      <S.Measure onLayout={handleLayout}>
        {width > 0 && (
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
        )}
      </S.Measure>
    </S.Frame>
  )
}
