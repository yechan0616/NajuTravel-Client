import { PageIntro } from 'shared/ui/PageIntro/page-intro.index'
import { messages } from 'shared/lib/messages'

export default function HomePage() {
  return <PageIntro title={messages.home.title} description={messages.home.description} />
}
