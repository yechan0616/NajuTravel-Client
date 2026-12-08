import * as S from './page-intro.styled'

type PageIntroProps = {
  title: string
  description?: string
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <S.Wrapper>
      <S.Title accessibilityRole='header'>{title}</S.Title>
      {description && <S.Description>{description}</S.Description>}
    </S.Wrapper>
  )
}
