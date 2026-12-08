import { useTheme } from '@emotion/react'

import { IconTile, ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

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
          detail={collectedDate.format(new Date(record.collectedAt))}
          leading={<IconTile name='checkmark.seal.fill' color={theme.color.accent.green} />}
        />
      ))}
    </ListSection>
  )
}
