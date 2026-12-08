import * as S from './card.styled'

type CardProps = {
  children: React.ReactNode
  onPress?: () => void
  accessibilityLabel?: string
}

export function Card({ children, onPress, accessibilityLabel }: CardProps) {
  return (
    <S.Card
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      {children}
    </S.Card>
  )
}
