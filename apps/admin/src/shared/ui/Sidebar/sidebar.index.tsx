'use client'

import { usePathname } from 'next/navigation'

import * as S from './sidebar.styled'

type SidebarProps = {
  brand: string
  items: { href: string; label: string }[]
  footer: React.ReactNode
}

export function Sidebar({ brand, items, footer }: SidebarProps) {
  const pathname = usePathname()

  return (
    <S.Wrapper>
      <S.Brand>{brand}</S.Brand>
      <S.List>
        {items.map((item) => (
          <li key={item.href}>
            <S.Item href={item.href} $isActive={pathname.startsWith(item.href)}>
              {item.label}
            </S.Item>
          </li>
        ))}
      </S.List>
      <S.Footer>{footer}</S.Footer>
    </S.Wrapper>
  )
}
