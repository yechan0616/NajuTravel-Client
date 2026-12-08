import { Stack, useLocalSearchParams } from 'expo-router'

import { CategoryStamps, useStampCategories } from 'features/stamps'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>()
  const { data: categories } = useStampCategories()
  const title = categories?.find((item) => item.slug === category)?.title ?? ''

  return (
    <Screen>
      <Stack.Screen options={{ title }} />
      <CategoryStamps category={category} />
    </Screen>
  )
}
