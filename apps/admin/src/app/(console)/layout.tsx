import { signOutAction } from 'features/auth'
import { getMe } from 'features/auth/api'
import { messages } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { ConsoleShell } from 'shared/ui/ConsoleShell/console-shell.index'
import { Sidebar } from 'shared/ui/Sidebar/sidebar.index'

const NAV = [
  { href: '/events', label: messages.nav.events },
  { href: '/stamp-categories', label: messages.nav.stampCategories },
  { href: '/stamps', label: messages.nav.stamps },
  { href: '/banners', label: messages.nav.banners },
]

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const me = await getMe()

  return (
    <ConsoleShell
      sidebar={
        <Sidebar
          brand={messages.appName}
          items={NAV}
          footer={
            <>
              <span>{me.email}</span>
              <form action={signOutAction}>
                <Button type='submit' size='sm'>
                  {messages.nav.signOut}
                </Button>
              </form>
            </>
          }
        />
      }
    >
      {children}
    </ConsoleShell>
  )
}
