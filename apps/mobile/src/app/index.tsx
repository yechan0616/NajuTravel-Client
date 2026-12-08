import { messages } from 'shared/lib/messages'
import { PageIntro } from 'shared/ui/PageIntro/page-intro.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function HomeScreen() {
  return (
    <Screen>
      <PageIntro title={messages.home.title} description={messages.home.description} />
    </Screen>
  )
}
