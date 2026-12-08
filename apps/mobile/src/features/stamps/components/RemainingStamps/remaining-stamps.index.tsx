import { useTheme } from '@emotion/react'
import { CaretDown, CaretUp } from 'phosphor-react-native'
import { useState } from 'react'

import { Text } from 'shared/ui/Text/text.index'

import { useMyStamps, useStamps } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './remaining-stamps.styled'

const CARET_SIZE = 24

export function RemainingStamps() {
  const theme = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const stamps = useStamps()
  const mine = useMyStamps()

  if (!stamps.data || !mine.data) return null

  const collectedIds = new Set(mine.data.map((record) => record.stamp.id))
  const remaining = stamps.data.filter((stamp) => !collectedIds.has(stamp.id))

  if (remaining.length === 0) {
    return (
      <S.Wrapper>
        <Text variant='title3'>{stampMessages.allCollected}</Text>
      </S.Wrapper>
    )
  }

  const Caret = isOpen ? CaretUp : CaretDown

  return (
    <S.Wrapper>
      <S.Header
        onPress={() => setIsOpen(!isOpen)}
        accessibilityRole='button'
        accessibilityState={{ expanded: isOpen }}
      >
        <Text variant='title3'>
          {stampMessages.remainingLead}
          <Text variant='title3' tone='brand'>
            {stampMessages.remainingCount(remaining.length)}
          </Text>
          {stampMessages.remainingTail}
        </Text>
        <Caret size={CARET_SIZE} color={theme.color.text.secondary} />
      </S.Header>
      {isOpen && (
        <S.List>
          {remaining.map((stamp) => (
            <S.Item key={stamp.id}>
              <Text variant='callout' weight='semibold'>
                {stamp.name}
              </Text>
              <Text variant='caption' tone='tertiary'>
                {stamp.address}
              </Text>
            </S.Item>
          ))}
        </S.List>
      )}
    </S.Wrapper>
  )
}
