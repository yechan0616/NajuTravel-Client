import type { AdminBanner } from '@naju/api-types'

import { formatDate } from 'shared/lib/date'
import { messages } from 'shared/lib/messages'
import { VisibilityBadge } from 'shared/ui/Badge/badge.index'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { MoveButtons } from 'shared/ui/MoveButtons/move-buttons.index'
import { Table, Td } from 'shared/ui/Table/table.index'

import { moveBannerAction } from '../../actions'
import { bannerMessages } from '../../lib/messages'

import * as S from './banner-table.styled'

const period = (banner: AdminBanner) => {
  if (!banner.startsOn && !banner.endsOn) return bannerMessages.always
  const start = banner.startsOn ? formatDate(banner.startsOn) : ''
  const end = banner.endsOn ? formatDate(banner.endsOn) : ''
  return `${start} ~ ${end}`
}

export function BannerTable({ banners }: { banners: AdminBanner[] }) {
  const ids = banners.map((banner) => banner.id)

  return (
    <Table columns={[...bannerMessages.columns]} isEmpty={banners.length === 0}>
      {banners.map((banner, index) => (
        <tr key={banner.id}>
          <Td>
            <MoveButtons
              action={moveBannerAction.bind(null, ids, index)}
              isFirst={index === 0}
              isLast={index === banners.length - 1}
            />
          </Td>
          <Td>
            <S.Thumbnail src={banner.image.url} alt={banner.title} />
          </Td>
          <Td>{banner.title}</Td>
          <Td>{period(banner)}</Td>
          <Td>
            <VisibilityBadge isVisible={banner.isVisible} />
          </Td>
          <Td>
            <ButtonLink size='sm' href={`/banners/${banner.id}`}>
              {messages.action.edit}
            </ButtonLink>
          </Td>
        </tr>
      ))}
    </Table>
  )
}
