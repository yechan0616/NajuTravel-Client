import { useTheme } from '@emotion/react'
import { Children, Fragment, isValidElement } from 'react'

import { Icon } from '../Icon/icon.index'
import { Text } from '../Text/text.index'

import * as S from './list.styled'

type ListSectionProps = {
  header?: string
  footer?: string
  children: React.ReactNode
}

// Inset grouped list, the layout of Settings and most first-party iOS screens.
export function ListSection({ header, footer, children }: ListSectionProps) {
  const rows = Children.toArray(children).filter(isValidElement)
  return (
    <S.Section>
      {header && (
        <S.Header>
          <Text variant='footnote' tone='secondary' accessibilityRole='header'>
            {header}
          </Text>
        </S.Header>
      )}
      <S.Group>
        {rows.map((row, index) => (
          <Fragment key={row.key ?? index}>
            {index > 0 && <S.Separator />}
            {row}
          </Fragment>
        ))}
      </S.Group>
      {footer && (
        <S.Footer>
          <Text variant='footnote' tone='secondary'>
            {footer}
          </Text>
        </S.Footer>
      )}
    </S.Section>
  )
}

type ListRowProps = {
  title: string
  subtitle?: string | null
  note?: string | null
  detail?: string | null
  leading?: React.ReactNode
  trailing?: React.ReactNode
  hasChevron?: boolean
  tone?: 'primary' | 'secondary' | 'brand' | 'danger'
  isCentered?: boolean
  subtitleLines?: number
  onPress?: () => void
  accessibilityLabel?: string
}

const CHEVRON_SIZE = 13

export function ListRow({
  title,
  subtitle,
  note,
  detail,
  leading,
  trailing,
  hasChevron = false,
  tone = 'primary',
  isCentered = false,
  subtitleLines = 2,
  onPress,
  accessibilityLabel,
}: ListRowProps) {
  const theme = useTheme()
  return (
    <S.Row
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      {leading}
      <S.Body $isCentered={isCentered}>
        <Text tone={tone} isCentered={isCentered}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant='subheadline' tone='secondary' numberOfLines={subtitleLines}>
            {subtitle}
          </Text>
        ) : null}
        {note ? (
          <Text variant='footnote' tone='tertiary' numberOfLines={2}>
            {note}
          </Text>
        ) : null}
      </S.Body>
      {detail ? <Text tone='secondary'>{detail}</Text> : null}
      {trailing}
      {hasChevron && (
        <Icon
          name='chevron.right'
          size={CHEVRON_SIZE}
          color={theme.color.text.tertiary}
          weight='semibold'
        />
      )}
    </S.Row>
  )
}

type IconTileProps = {
  name: React.ComponentProps<typeof Icon>['name']
  color: string
}

const TILE_ICON = 17

export function IconTile({ name, color }: IconTileProps) {
  const theme = useTheme()
  return (
    <S.Tile $color={color}>
      <Icon name={name} size={TILE_ICON} color={theme.color.text.inverse} weight='semibold' />
    </S.Tile>
  )
}
