import * as S from './screen.styled'

type ScreenProps = {
  children: React.ReactNode
  isScrollable?: boolean
}

// automatic content insets keep content clear of the status bar, glass header and native tab bar.
export function Screen({ children, isScrollable = true }: ScreenProps) {
  return (
    <S.Wrapper edges={['left', 'right']}>
      {isScrollable ? (
        <S.Scroll contentInsetAdjustmentBehavior='automatic'>
          <S.Content>{children}</S.Content>
        </S.Scroll>
      ) : (
        <S.Content>{children}</S.Content>
      )}
    </S.Wrapper>
  )
}
