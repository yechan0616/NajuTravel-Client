import * as S from './console-shell.styled'

type ConsoleShellProps = {
  sidebar: React.ReactNode
  children: React.ReactNode
}

export function ConsoleShell({ sidebar, children }: ConsoleShellProps) {
  return (
    <S.Wrapper>
      {sidebar}
      <S.Main>
        <S.Content>{children}</S.Content>
      </S.Main>
    </S.Wrapper>
  )
}
