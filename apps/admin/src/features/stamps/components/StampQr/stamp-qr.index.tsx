import type { AdminStamp } from '@naju/api-types'

import { ButtonLink } from 'shared/ui/Button/button.index'

import { stampMessages } from '../../lib/messages'
import { qrPayload, qrSvg } from '../../lib/qr'
import { PrintButton } from '../PrintButton/print-button.index'
import { ReissueQrButton } from '../ReissueQrButton/reissue-qr-button.index'

import * as S from './stamp-qr.styled'

export async function StampQr({ stamp }: { stamp: AdminStamp }) {
  const svg = await qrSvg(stamp.qrCode)

  return (
    <S.Wrapper>
      <S.Sheet>
        {/* SVG markup is generated on the server by the qrcode package, not user input */}
        <S.Code dangerouslySetInnerHTML={{ __html: svg }} />
        <S.Name>{stamp.name}</S.Name>
        <S.Address>{stamp.address}</S.Address>
      </S.Sheet>
      <S.Side>
        <S.Hint>{stampMessages.qrHint}</S.Hint>
        <S.Payload>{qrPayload(stamp.qrCode)}</S.Payload>
        <S.Actions>
          <PrintButton label={stampMessages.print} />
          <ButtonLink href={`/stamps/${stamp.id}/qr/download`} prefetch={false}>
            {stampMessages.download}
          </ButtonLink>
        </S.Actions>
        <ReissueQrButton stampId={stamp.id} />
      </S.Side>
    </S.Wrapper>
  )
}
