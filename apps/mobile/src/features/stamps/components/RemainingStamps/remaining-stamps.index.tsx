import { useTheme } from '@emotion/react'

import { IconTile, ListRow, ListSection } from 'shared/ui/List/list.index'

import { useMyStamps, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

export function RemainingStamps() {
  const theme = useTheme()
  const stamps = useStamps()
  const mine = useMyStamps()

  if (!stamps.data || !mine.data) return null

  const collectedIds = new Set(mine.data.map((record) => record.stamp.id))
  const remaining = stamps.data.filter((stamp) => !collectedIds.has(stamp.id))

  return (
    <ListSection header={stampMessages.remainingTitle}>
      {remaining.length === 0 ? (
        <ListRow
          title={stampMessages.allCollected}
          leading={<IconTile name='checkmark.seal.fill' color={theme.color.accent.green} />}
        />
      ) : (
        remaining.map((stamp) => (
          <ListRow
            key={stamp.id}
            title={stamp.name}
            subtitle={stamp.address}
            leading={<IconTile name='mappin.and.ellipse' color={theme.color.accent.orange} />}
          />
        ))
      )}
    </ListSection>
  )
}
