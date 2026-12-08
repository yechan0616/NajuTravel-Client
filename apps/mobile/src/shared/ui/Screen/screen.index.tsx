import * as S from './screen.styled'

export function Screen({ children }: { children: React.ReactNode }) {
  return <S.Wrapper edges={['top', 'left', 'right']}>{children}</S.Wrapper>
}
