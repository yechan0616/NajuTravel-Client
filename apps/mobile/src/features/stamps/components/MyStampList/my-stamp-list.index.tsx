import { useTheme } from '@emotion/react'

import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Thumbnail } from 'shared/ui/Thumbnail/thumbnail.index'

import { useMyStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

const collectedDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: 'long',
  day: 'numeric',
})

export function MyStampList() {
  const theme = useTheme()
  const mine = useMyStamps()

  return (
    <ListSection header={stampMessages.myTitle}>
      {mine.isPending && <Loading />}
      {mine.isError && <Failure error={mine.error} onRetry={() => mine.refetch()} />}
      {mine.data?.length === 0 && <ListRow title={stampMessages.myEmpty} tone='secondary' />}
      {mine.data?.map((record) => (
        <ListRow
          key={record.stamp.id}
          title={record.stamp.name}
          subtitle={record.stamp.address}
          detail={collectedDate.format(new Date(record.collectedAt))}
          leading={<Thumbnail url={record.stamp.image?.url} size={theme.size.avatar.md} />}
        />
      ))}
    </ListSection>
  )
}
