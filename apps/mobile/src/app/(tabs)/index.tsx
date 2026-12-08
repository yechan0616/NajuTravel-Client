import { BannerCarousel } from 'features/banners'
import { WeeklyEvents, eventMessages } from 'features/events'
import { ProfileGreeting } from 'features/profile'
import { RemainingStamps, StampProgress } from 'features/stamps'
import { Columns } from 'shared/ui/Columns/columns.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Section } from 'shared/ui/Section/section.index'

export default function HomeScreen() {
  return (
    <Screen>
      <Columns
        start={
          <Section>
            <ProfileGreeting />
            <StampProgress />
            <RemainingStamps />
            <BannerCarousel />
          </Section>
        }
        end={
          <Section title={eventMessages.weekTitle}>
            <WeeklyEvents />
          </Section>
        }
      />
    </Screen>
  )
}
