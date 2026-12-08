import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'

import type { AppTheme } from '@naju/theme'

import { IconTile, ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useStampCategories, useStampSummary } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

// Categories come from the admin, so tile colors cycle instead of being tied to a slug.
const tileColors = (theme: AppTheme) => [
  theme.color.accent.blue,
  theme.color.accent.orange,
  theme.color.accent.green,
  theme.color.accent.purple,
  theme.color.accent.pink,
  theme.color.accent.teal,
]

export function CategoryList() {
  const theme = useTheme()
  const router = useRouter()
  const categories = useStampCategories()
  const summary = useStampSummary()

  if (categories.isPending) return <Loading />
  if (categories.isError)
    return <Failure error={categories.error} onRetry={() => categories.refetch()} />

  const progress = new Map(summary.data?.byCategory.map((item) => [item.slug, item]))
  const colors = tileColors(theme)

  return (
    <ListSection>
      {categories.data.map((category, index) => {
        const counts = progress.get(category.slug)
        return (
          <ListRow
            key={category.slug}
            title={category.title}
            subtitle={category.description}
            detail={stampMessages.progress(
              counts?.collected ?? 0,
              counts?.total ?? category.stampCount,
            )}
            leading={<IconTile name='seal.fill' color={colors[index % colors.length] ?? ''} />}
            hasChevron
            onPress={() =>
              router.push({ pathname: '/stamps/[category]', params: { category: category.slug } })
            }
          />
        )
      })}
    </ListSection>
  )
}
