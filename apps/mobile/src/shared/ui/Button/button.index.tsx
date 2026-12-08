import { ActivityIndicator } from 'react-native'

import * as S from './button.styled'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: S.ButtonVariant
  isFull?: boolean
  isLoading?: boolean
  isDisabled?: boolean
  icon?: React.ReactNode
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  isFull = false,
  isLoading = false,
  isDisabled = false,
  icon,
}: ButtonProps) {
  const disabled = isDisabled || isLoading
  const content = (
    <>
      {isLoading ? <ActivityIndicator /> : icon}
      <S.Label $variant={variant}>{label}</S.Label>
    </>
  )
  const a11y = {
    accessibilityRole: 'button' as const,
    accessibilityState: { disabled, busy: isLoading },
  }

  if (variant === 'glass') {
    return (
      <S.GlassPress
        $isFull={isFull}
        $isDisabled={disabled}
        disabled={disabled}
        onPress={onPress}
        {...a11y}
      >
        <S.GlassFill shape='capsule' isInteractive>
          {content}
        </S.GlassFill>
      </S.GlassPress>
    )
  }

  return (
    <S.Button
      $variant={variant}
      $isFull={isFull}
      $isDisabled={disabled}
      disabled={disabled}
      onPress={onPress}
      {...a11y}
    >
      {content}
    </S.Button>
  )
}
