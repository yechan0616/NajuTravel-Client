import { EventCalendar } from 'features/events'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function CalendarScreen() {
  return (
    <Screen background='base'>
      <EventCalendar />
    </Screen>
  )
}
