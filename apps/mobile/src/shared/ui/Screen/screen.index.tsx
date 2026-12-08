import * as S from './screen.styled'

type ScreenProps = {
  children: React.ReactNode
  isScrollable?: boolean
  hasTopInset?: boolean
  overlay?: React.ReactNode
}

export function Screen({
  children,
  isScrollable = true,
  hasTopInset = false,
  overlay,
}: ScreenProps) {
  const edges = hasTopInset ? (['top', 'left', 'right'] as const) : (['left', 'right'] as const)
  return (
    <S.Wrapper edges={edges}>
      {isScrollable ? (
        <S.Scroll>
          <S.Content>{children}</S.Content>
        </S.Scroll>
      ) : (
        <S.Content>{children}</S.Content>
      )}
      {overlay}
    </S.Wrapper>
  )
}
