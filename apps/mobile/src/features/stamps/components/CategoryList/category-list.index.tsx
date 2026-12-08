import { useRouter } from 'expo-router'

import { Card } from 'shared/ui/Card/card.index'
import { Grid } from 'shared/ui/Grid/grid.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useStampCategories, useStampSummary } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './category-list.styled'

export function CategoryList() {
  const router = useRouter()
  const categories = useStampCategories()
  const summary = useStampSummary()

  if (categories.isPending) return <Loading />
  if (categories.isError)
    return <Failure error={categories.error} onRetry={() => categories.refetch()} />

  const progress = new Map(summary.data?.byCategory.map((item) => [item.slug, item]))

  return (
    <Grid>
      {categories.data.map((category) => {
        const counts = progress.get(category.slug)
        return (
          <Card
            key={category.slug}
            onPress={() =>
              router.push({ pathname: '/stamps/[category]', params: { category: category.slug } })
            }
            accessibilityLabel={category.title}
          >
            <S.Header>
              <Text variant='title3'>{category.title}</Text>
              <Text variant='callout' tone='brand' weight='semibold'>
                {stampMessages.progress(
                  counts?.collected ?? 0,
                  counts?.total ?? category.stampCount,
                )}
              </Text>
            </S.Header>
            <Text variant='caption' tone='secondary'>
              {category.description}
            </Text>
          </Card>
        )
      })}
    </Grid>
  )
}
