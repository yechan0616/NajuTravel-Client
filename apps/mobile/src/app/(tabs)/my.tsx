import { useSession, useSignOut } from 'features/auth'
import { AccountActions, ProfileEditor } from 'features/profile'
import { MyStampList, stampMessages } from 'features/stamps'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Section } from 'shared/ui/Section/section.index'

export default function MyScreen() {
  const signOut = useSignOut()
  const { endSession } = useSession()

  return (
    <Screen>
      <Section>
        <ProfileEditor />
      </Section>
      <Section title={stampMessages.myTitle}>
        <MyStampList />
      </Section>
      <Section>
        <AccountActions
          onSignOut={() => signOut.mutate()}
          isSigningOut={signOut.isPending}
          onAccountDeleted={() => void endSession()}
        />
      </Section>
    </Screen>
  )
}
