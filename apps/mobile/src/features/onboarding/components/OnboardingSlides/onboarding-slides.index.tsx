import { useTheme } from '@emotion/react'
import { CalendarBlank, ForkKnife, Stamp } from 'phosphor-react-native'
import { useState } from 'react'

import { Button } from 'shared/ui/Button/button.index'
import { Text } from 'shared/ui/Text/text.index'

import { onboardingMessages } from '../../lib/messages'
import { useOnboarding } from '../OnboardingProvider/onboarding-provider.index'

import * as S from './onboarding-slides.styled'

const ICONS = [CalendarBlank, ForkKnife, Stamp]
const ICON_SIZE = 120

export function OnboardingSlides() {
  const theme = useTheme()
  const { complete } = useOnboarding()
  const [page, setPage] = useState(0)
  const isLast = page === onboardingMessages.slides.length - 1
  const Icon = ICONS[page] ?? Stamp

  const handlePress = () => {
    if (isLast) void complete()
    else setPage(page + 1)
  }

  return (
    <S.Wrapper edges={['top', 'bottom', 'left', 'right']}>
      <S.Center>
        <S.IconCircle>
          <Icon size={ICON_SIZE} weight='duotone' color={theme.color.brand.primary} />
        </S.IconCircle>
        <Text variant='title1' isCentered>
          {onboardingMessages.slides[page]}
        </Text>
      </S.Center>
      <S.Bottom>
        <S.Dots
          accessible
          accessibilityLabel={onboardingMessages.page(page + 1, onboardingMessages.slides.length)}
        >
          {onboardingMessages.slides.map((slide, index) => (
            <S.Dot key={slide} $isActive={index === page} />
          ))}
        </S.Dots>
        <Button
          label={isLast ? onboardingMessages.start : onboardingMessages.next}
          onPress={handlePress}
          isFull
        />
      </S.Bottom>
    </S.Wrapper>
  )
}
