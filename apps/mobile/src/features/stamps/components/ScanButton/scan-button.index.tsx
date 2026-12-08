import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'
import { QrCode } from 'phosphor-react-native'
import { useEffect, useState } from 'react'
import { Animated } from 'react-native'

import { Text } from 'shared/ui/Text/text.index'

import { stampMessages } from '../../lib/messages'

import * as S from './scan-button.styled'

const TOOLTIP_VISIBLE_MS = 10_000
const TOOLTIP_FADE_MS = 500
const ICON_SIZE = 28

export function ScanButton() {
  const theme = useTheme()
  const router = useRouter()
  const [opacity] = useState(() => new Animated.Value(1))
  const [hasTooltip, setHasTooltip] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: TOOLTIP_FADE_MS,
        useNativeDriver: true,
      }).start(() => setHasTooltip(false))
    }, TOOLTIP_VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [opacity])

  return (
    <S.Wrapper pointerEvents='box-none'>
      {hasTooltip && (
        <S.Tooltip style={{ opacity }}>
          <Text variant='caption' tone='inverse' weight='semibold'>
            {stampMessages.scan.tooltip}
          </Text>
        </S.Tooltip>
      )}
      <S.Button
        onPress={() => router.push('/scan')}
        accessibilityRole='button'
        accessibilityLabel={stampMessages.scan.open}
      >
        <QrCode size={ICON_SIZE} color={theme.color.brand.primary} />
      </S.Button>
    </S.Wrapper>
  )
}
