import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'

import { Icon } from 'shared/ui/Icon/icon.index'
import { Section } from 'shared/ui/Section/section.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMyStamps, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './stamp-shelf.styled'

const BADGE_ICON = 14
const PLACEHOLDER_ICON = 28

// Places not yet visited first, so the shelf reads as "where to go next".
export function StampShelf() {
  const theme = useTheme()
  const router = useRouter()
  const stamps = useStamps()
  const mine = useMyStamps()

  if (!stamps.data || stamps.data.length === 0) return null

  const collectedIds = new Set(mine.data?.map((record) => record.stamp.id))
  const ordered = [...stamps.data].sort(
    (a, b) => Number(collectedIds.has(a.id)) - Number(collectedIds.has(b.id)),
  )

  return (
    <Section
      title={stampMessages.title}
      meta={stampMessages.progress(collectedIds.size, stamps.data.length)}
      onPress={() => router.navigate('/stamps')}
    >
      <S.Scroll
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={S.scrollContent(theme)}
      >
        {ordered.map((stamp) => {
          const isCollected = collectedIds.has(stamp.id)
          return (
            <S.Item
              key={stamp.id}
              onPress={() =>
                router.navigate({
                  pathname: '/stamps/[category]',
                  params: { category: stamp.category },
                })
              }
              accessibilityRole='button'
              accessibilityLabel={
                isCollected ? `${stamp.name}, ${stampMessages.collected}` : stamp.name
              }
            >
              <S.Media>
                {stamp.image ? (
                  <S.Photo source={{ uri: stamp.image.url }} contentFit='cover' transition={150} />
                ) : (
                  <S.Placeholder>
                    <Icon
                      name='mappin.and.ellipse'
                      size={PLACEHOLDER_ICON}
                      color={theme.color.text.tertiary}
                    />
                  </S.Placeholder>
                )}
                {isCollected && (
                  <S.Badge>
                    <Icon
                      name='checkmark.circle.fill'
                      size={BADGE_ICON}
                      color={theme.color.text.inverse}
                    />
                    <Text variant='caption' tone='inverse' weight='semibold'>
                      {stampMessages.collected}
                    </Text>
                  </S.Badge>
                )}
              </S.Media>
              <Text variant='subheadline' weight='semibold' numberOfLines={1}>
                {stamp.name}
              </Text>
              <Text variant='footnote' tone='secondary' numberOfLines={1}>
                {stamp.address}
              </Text>
            </S.Item>
          )
        })}
      </S.Scroll>
    </Section>
  )
}
