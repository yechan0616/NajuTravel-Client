import { useTheme } from '@emotion/react'
import { SealCheck } from 'phosphor-react-native'

import { Card } from 'shared/ui/Card/card.index'
import { Grid } from 'shared/ui/Grid/grid.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMyStamps, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './category-stamps.styled'

const BADGE_ICON = 16

export function CategoryStamps({ category }: { category: string }) {
  const theme = useTheme()
  const stamps = useStamps(category)
  const mine = useMyStamps()

  if (stamps.isPending) return <Loading />
  if (stamps.isError) return <Failure error={stamps.error} onRetry={() => stamps.refetch()} />
  if (stamps.data.length === 0) return <Empty message={stampMessages.categoryEmpty} />

  const collectedIds = new Set(mine.data?.map((record) => record.stamp.id))

  return (
    <Grid>
      {stamps.data.map((stamp) => (
        <Card key={stamp.id}>
          {stamp.image && <S.Photo source={{ uri: stamp.image.url }} contentFit='cover' />}
          <S.Header>
            <Text variant='title3'>{stamp.name}</Text>
            {collectedIds.has(stamp.id) && (
              <S.Badge>
                <SealCheck size={BADGE_ICON} weight='fill' color={theme.color.brand.primary} />
                <Text variant='caption' tone='brand' weight='semibold'>
                  {stampMessages.collected}
                </Text>
              </S.Badge>
            )}
          </S.Header>
          <Text variant='callout' tone='secondary'>
            {stamp.address}
          </Text>
          {stamp.description ? (
            <Text variant='caption' tone='secondary'>
              {stamp.description}
            </Text>
          ) : null}
        </Card>
      ))}
    </Grid>
  )
}
