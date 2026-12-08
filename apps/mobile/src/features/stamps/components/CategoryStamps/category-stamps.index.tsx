import { useTheme } from '@emotion/react'

import { Icon } from 'shared/ui/Icon/icon.index'
import { IconTile, ListRow, ListSection } from 'shared/ui/List/list.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useMyStamps, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './category-stamps.styled'

const BADGE_ICON = 22

export function CategoryStamps({ category }: { category: string }) {
  const theme = useTheme()
  const stamps = useStamps(category)
  const mine = useMyStamps()

  if (stamps.isPending) return <Loading />
  if (stamps.isError) return <Failure error={stamps.error} onRetry={() => stamps.refetch()} />
  if (stamps.data.length === 0) return <Empty message={stampMessages.categoryEmpty} />

  const collectedIds = new Set(mine.data?.map((record) => record.stamp.id))
  const collected = stamps.data.filter((stamp) => collectedIds.has(stamp.id)).length

  return (
    <ListSection header={stampMessages.categoryHeader(collected, stamps.data.length)}>
      {stamps.data.map((stamp) => {
        const isCollected = collectedIds.has(stamp.id)
        return (
          <ListRow
            key={stamp.id}
            title={stamp.name}
            subtitle={stamp.address}
            note={stamp.description}
            leading={
              stamp.image ? (
                <S.Photo source={{ uri: stamp.image.url }} contentFit='cover' />
              ) : (
                <IconTile name='mappin.and.ellipse' color={theme.color.accent.orange} />
              )
            }
            trailing={
              isCollected ? (
                <Icon
                  name='checkmark.seal.fill'
                  size={BADGE_ICON}
                  color={theme.color.accent.green}
                />
              ) : null
            }
            accessibilityLabel={
              isCollected ? `${stamp.name}, ${stampMessages.collected}` : stamp.name
            }
          />
        )
      })}
    </ListSection>
  )
}
