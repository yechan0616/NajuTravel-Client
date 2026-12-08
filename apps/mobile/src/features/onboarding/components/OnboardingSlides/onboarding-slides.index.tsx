import { useTheme } from '@emotion/react'

import { Button } from 'shared/ui/Button/button.index'
import { Icon, type IconName } from 'shared/ui/Icon/icon.index'
import { Text } from 'shared/ui/Text/text.index'

import { onboardingMessages } from '../../lib/messages'
import { useOnboarding } from '../OnboardingProvider/onboarding-provider.index'

import * as S from './onboarding-slides.styled'

const ICONS: IconName[] = ['calendar', 'fork.knife', 'seal.fill']
const ICON_SIZE = 34

// The "What's New" welcome sheet of first-party apps: title, feature rows, one button.
export function OnboardingSlides() {
  const theme = useTheme()
  const { complete } = useOnboarding()

  return (
    <S.Wrapper edges={['top', 'bottom', 'left', 'right']}>
      <S.Scroll alwaysBounceVertical={false} contentContainerStyle={S.scrollContent(theme)}>
        <Text variant='largeTitle' isCentered accessibilityRole='header'>
          {onboardingMessages.title}
        </Text>
        <S.Features>
          {onboardingMessages.features.map((feature, index) => (
            <S.Feature key={feature.title}>
              <S.FeatureIcon>
                <Icon
                  name={ICONS[index] ?? 'seal.fill'}
                  size={ICON_SIZE}
                  color={theme.color.brand.primary}
                />
              </S.FeatureIcon>
              <S.FeatureText>
                <Text variant='headline'>{feature.title}</Text>
                <Text variant='subheadline' tone='secondary'>
                  {feature.body}
                </Text>
              </S.FeatureText>
            </S.Feature>
          ))}
        </S.Features>
      </S.Scroll>
      <S.Bottom>
        <Button label={onboardingMessages.start} onPress={() => void complete()} isFull />
      </S.Bottom>
    </S.Wrapper>
  )
}
