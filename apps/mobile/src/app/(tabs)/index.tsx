import { BannerCarousel } from 'features/banners'
import { WeeklyEvents } from 'features/events'
import { ProfileGreeting } from 'features/profile'
import { RemainingStamps, StampProgress } from 'features/stamps'
import { Columns } from 'shared/ui/Columns/columns.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Section } from 'shared/ui/Section/section.index'

export default function HomeScreen() {
  return (
    <Screen>
      <ProfileGreeting />
      <Columns
        start={
          <>
            <StampProgress />
            <Section>
              <BannerCarousel />
            </Section>
          </>
        }
        end={
          <>
            <WeeklyEvents />
            <RemainingStamps />
          </>
        }
      />
    </Screen>
  )
}
