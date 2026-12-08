import { messages } from 'shared/lib/messages'

import { Button } from '../Button/button.index'

import * as S from './filter.styled'

export function Filter({ children }: { children: React.ReactNode }) {
  return (
    <S.Form method='get'>
      {children}
      <Button type='submit' size='sm'>
        {messages.action.filter}
      </Button>
    </S.Form>
  )
}

export const FilterLabel = S.Label
export const FilterInput = S.Input
export const FilterSelect = S.Select
