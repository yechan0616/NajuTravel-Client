import { StampCategoryTable, stampCategoryMessages } from 'features/stamp-categories'
import { getStampCategories } from 'features/stamp-categories/api'
import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

export default async function StampCategoriesPage() {
  const categories = await getStampCategories()

  return (
    <>
      <PageHeader
        title={stampCategoryMessages.title}
        description={stampCategoryMessages.description}
        actions={
          <ButtonLink variant='primary' href='/stamp-categories/new'>
            {messages.action.create}
          </ButtonLink>
        }
      />
      <StampCategoryTable categories={categories} />
    </>
  )
}
