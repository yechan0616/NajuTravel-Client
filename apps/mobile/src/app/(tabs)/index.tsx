import { BannerCarousel } from 'features/banners'
import { WeeklyEvents, eventMessages } from 'features/events'
import { ProfileGreeting } from 'features/profile'
import { RemainingStamps, ScanButton, StampProgress } from 'features/stamps'
import { Divider } from 'shared/ui/Divider/divider.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Section } from 'shared/ui/Section/section.index'

export default function HomeScreen() {
  return (
    <Screen hasTopInset overlay={<ScanButton />}>
      <Section>
        <ProfileGreeting />
        <StampProgress />
        <RemainingStamps />
        <BannerCarousel />
      </Section>
      <Divider />
      <Section title={eventMessages.weekTitle}>
        <WeeklyEvents />
      </Section>
    </Screen>
  )
}
