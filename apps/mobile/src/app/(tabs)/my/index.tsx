import { useSession, useSignOut } from 'features/auth'
import { AccountActions, ProfileEditor } from 'features/profile'
import { MyStampList } from 'features/stamps'
import { Columns } from 'shared/ui/Columns/columns.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function MyScreen() {
  const signOut = useSignOut()
  const { endSession } = useSession()

  return (
    <Screen>
      <Columns
        start={<ProfileEditor />}
        end={
          <>
            <MyStampList />
            <AccountActions
              onSignOut={() => signOut.mutate()}
              isSigningOut={signOut.isPending}
              onAccountDeleted={() => void endSession()}
            />
          </>
        }
      />
    </Screen>
  )
}
