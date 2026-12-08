import * as S from './page-header.styled'

type PageHeaderProps = {
  title: string
  description?: string
  actions?: React.ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <S.Wrapper>
      <S.Text>
        <S.Title>{title}</S.Title>
        {description && <S.Description>{description}</S.Description>}
      </S.Text>
      {actions && <S.Actions>{actions}</S.Actions>}
    </S.Wrapper>
  )
}
