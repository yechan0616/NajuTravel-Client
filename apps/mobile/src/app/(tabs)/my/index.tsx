import { useSession, useSignOut } from 'features/auth'
import { AccountActions, ProfileEditor } from 'features/profile'
import { MyStampList, stampMessages } from 'features/stamps'
import { Columns } from 'shared/ui/Columns/columns.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Section } from 'shared/ui/Section/section.index'

export default function MyScreen() {
  const signOut = useSignOut()
  const { endSession } = useSession()

  return (
    <Screen>
      <Columns
        start={
          <>
            <Section>
              <ProfileEditor />
            </Section>
            <Section>
              <AccountActions
                onSignOut={() => signOut.mutate()}
                isSigningOut={signOut.isPending}
                onAccountDeleted={() => void endSession()}
              />
            </Section>
          </>
        }
        end={
          <Section title={stampMessages.myTitle}>
            <MyStampList />
          </Section>
        }
      />
    </Screen>
  )
}
