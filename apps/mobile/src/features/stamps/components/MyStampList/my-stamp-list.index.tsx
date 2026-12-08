import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMyStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './my-stamp-list.styled'

const collectedDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: 'long',
  day: 'numeric',
})

export function MyStampList() {
  const mine = useMyStamps()

  if (mine.isPending) return <Loading />
  if (mine.isError) return <Failure error={mine.error} onRetry={() => mine.refetch()} />
  if (mine.data.length === 0) return <Empty message={stampMessages.myEmpty} />

  return (
    <S.List>
      {mine.data.map((record) => (
        <S.Item key={record.stamp.id}>
          <Text variant='body' weight='semibold'>
            {record.stamp.name}
          </Text>
          <Text variant='caption' tone='tertiary'>
            {stampMessages.collectedOn(collectedDate.format(new Date(record.collectedAt)))}
          </Text>
        </S.Item>
      ))}
    </S.List>
  )
}
