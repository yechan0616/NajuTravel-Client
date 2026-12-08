import { getStampCategories } from 'features/stamp-categories/api'
import { StampForm, stampMessages } from 'features/stamps'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'
import { StatusMessage } from 'shared/ui/StatusMessage/status-message.index'

type Props = { searchParams: Promise<{ categoryId?: string }> }

export default async function NewStampPage({ searchParams }: Props) {
  const { categoryId } = await searchParams
  const categories = await getStampCategories()

  if (categories.length === 0) {
    return (
      <StatusMessage>
        <p>{stampMessages.needCategory}</p>
        <ButtonLink href='/stamp-categories/new'>{stampMessages.category}</ButtonLink>
      </StatusMessage>
    )
  }

  return (
    <>
      <PageHeader title={stampMessages.newTitle} />
      <StampForm categories={categories} defaultCategoryId={categoryId} />
    </>
  )
}
