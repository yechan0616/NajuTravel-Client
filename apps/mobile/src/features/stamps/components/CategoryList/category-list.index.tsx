import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'

import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Thumbnail } from 'shared/ui/Thumbnail/thumbnail.index'

import { useStampCategories, useStampSummary, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

export function CategoryList() {
  const theme = useTheme()
  const router = useRouter()
  const categories = useStampCategories()
  const summary = useStampSummary()
  const stamps = useStamps()

  if (categories.isPending) return <Loading />
  if (categories.isError)
    return <Failure error={categories.error} onRetry={() => categories.refetch()} />

  const progress = new Map(summary.data?.byCategory.map((item) => [item.slug, item]))
  // Categories have no image of their own; the first place photo stands in for them.
  const cover = (slug: string) =>
    stamps.data?.find((stamp) => stamp.category === slug && stamp.image)?.image?.url

  return (
    <ListSection>
      {categories.data.map((category) => {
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
            leading={<Thumbnail url={cover(category.slug)} size={theme.size.thumbnail} />}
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
