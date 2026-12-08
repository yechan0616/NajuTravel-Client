import * as S from './status-message.styled'

export function StatusMessage({ children }: { children: React.ReactNode }) {
  return <S.Wrapper role='status'>{children}</S.Wrapper>
}
