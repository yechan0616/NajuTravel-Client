import * as S from './screen.styled'

type ScreenProps = {
  children: React.ReactNode
  background?: S.ScreenBackground
}

// Bounces only when content is taller than the screen; insets keep it clear of the glass header and tab bar.
export function Screen({ children, background = 'grouped' }: ScreenProps) {
  return (
    <S.Wrapper edges={['left', 'right']} $background={background}>
      <S.Scroll contentInsetAdjustmentBehavior='automatic' alwaysBounceVertical={false}>
        <S.Content>{children}</S.Content>
      </S.Scroll>
    </S.Wrapper>
  )
}
