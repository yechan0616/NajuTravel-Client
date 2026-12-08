import { isLiquidGlassAvailable } from 'expo-glass-effect'
import type { ViewProps } from 'react-native'

import * as S from './glass.styled'

type GlassProps = ViewProps & {
  shape?: S.GlassShape
  isInteractive?: boolean
}

const HAS_LIQUID_GLASS = isLiquidGlassAvailable()

// Liquid Glass is for the control layer (buttons, bars, sheets), not for content cards.
export function Glass({
  shape = 'rounded',
  isInteractive = false,
  children,
  ...props
}: GlassProps) {
  if (!HAS_LIQUID_GLASS) {
    return (
      <S.Fallback $shape={shape} {...props}>
        {children}
      </S.Fallback>
    )
  }
  return (
    <S.Glass $shape={shape} isInteractive={isInteractive} glassEffectStyle='regular' {...props}>
      {children}
    </S.Glass>
  )
}
