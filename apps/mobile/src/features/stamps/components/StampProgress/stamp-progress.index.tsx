import { Text } from 'shared/ui/Text/text.index'

import { useStampSummary } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

export function StampProgress() {
  const { data } = useStampSummary()
  const count = data?.collected ?? 0

  return (
    <Text variant='title3'>
      {stampMessages.collectedLead}
      <Text variant='title3' tone='brand'>
        {stampMessages.collectedCount(count)}
      </Text>
      {stampMessages.collectedTail}
    </Text>
  )
}
