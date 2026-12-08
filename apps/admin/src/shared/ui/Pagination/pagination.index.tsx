import { messages } from 'shared/lib/messages'

import { ButtonLink } from '../Button/button.index'

import * as S from './pagination.styled'

type PaginationProps = {
  page: number
  totalPages: number
  href: (page: number) => string
}

export function Pagination({ page, totalPages, href }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <S.Wrapper aria-label='pagination'>
      {page > 0 && (
        <ButtonLink size='sm' href={href(page - 1)}>
          {messages.common.previous}
        </ButtonLink>
      )}
      <span>{messages.common.page(page + 1, totalPages)}</span>
      {page + 1 < totalPages && (
        <ButtonLink size='sm' href={href(page + 1)}>
          {messages.common.next}
        </ButtonLink>
      )}
    </S.Wrapper>
  )
}
