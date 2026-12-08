import type { Asset } from '@naju/api-types'

import { messages } from 'shared/lib/messages'

import { Checkbox } from '../Form/form.index'

import * as S from './image-field.styled'

type ImageFieldProps = {
  current?: Asset | null
  isRequired?: boolean
}

export function ImageField({ current, isRequired }: ImageFieldProps) {
  return (
    <S.Wrapper>
      <S.Label>{messages.common.image}</S.Label>
      {current && (
        <>
          <S.Preview src={current.url} alt={messages.common.currentImage} />
          <input type='hidden' name='imageId' value={current.id} />
        </>
      )}
      <input
        type='file'
        name='image'
        accept='image/jpeg,image/png,image/webp'
        required={isRequired && !current}
      />
      {current && !isRequired && (
        <Checkbox name='removeImage' label={messages.common.removeImage} />
      )}
    </S.Wrapper>
  )
}
