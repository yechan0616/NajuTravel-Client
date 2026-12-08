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
  return (
    <S.Button
      $variant={variant}
      $isFull={isFull}
      $isDisabled={disabled}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole='button'
      accessibilityState={{ disabled, busy: isLoading }}
    >
      {isLoading ? <ActivityIndicator /> : icon}
      <S.Label $variant={variant}>{label}</S.Label>
    </S.Button>
  )
}
