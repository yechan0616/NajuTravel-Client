import { useRouter } from 'expo-router'

import { Section } from 'shared/ui/Section/section.index'
import { Text } from 'shared/ui/Text/text.index'

import { useStampSummary } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'

import * as S from './stamp-progress.styled'

// Fitness-style summary card: one big number, a bar and a single sentence.
export function StampProgress() {
  const router = useRouter()
  const { data } = useStampSummary()
  const collected = data?.collected ?? 0
  const total = data?.total ?? 0
  const ratio = total > 0 ? collected / total : 0

  return (
    <Section
      title={stampMessages.title}
      action={
        <S.Link onPress={() => router.navigate('/stamps')} accessibilityRole='link'>
          <Text variant='subheadline' tone='brand'>
            {stampMessages.seeAll}
          </Text>
        </S.Link>
      }
    >
      <S.Card accessible accessibilityLabel={stampMessages.progressLabel(collected, total)}>
        <S.Count>
          <Text variant='largeTitle' tone='brand'>
            {collected}
          </Text>
          <Text variant='title3' tone='secondary' weight='semibold'>
            {stampMessages.ofTotal(total)}
          </Text>
        </S.Count>
        <S.Track>
          <S.Fill $ratio={ratio} />
        </S.Track>
        <Text variant='subheadline' tone='secondary'>
          {stampMessages.progressNote(total - collected)}
        </Text>
      </S.Card>
    </Section>
  )
}
