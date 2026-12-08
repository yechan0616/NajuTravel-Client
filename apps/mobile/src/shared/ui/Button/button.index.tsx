import * as S from './button.styled'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: S.ButtonVariant
  isFull?: boolean
}

export function Button({ label, onPress, variant = 'primary', isFull = false }: ButtonProps) {
  const text = <S.Label $variant={variant}>{label}</S.Label>

  if (variant === 'glass') {
    return (
      <S.GlassPress $isFull={isFull} onPress={onPress} accessibilityRole='button'>
        <S.GlassFill shape='capsule' isInteractive>
          {text}
        </S.GlassFill>
      </S.GlassPress>
    )
  }

  return (
    <S.Button $variant={variant} $isFull={isFull} onPress={onPress} accessibilityRole='button'>
      {text}
    </S.Button>
  )
}
