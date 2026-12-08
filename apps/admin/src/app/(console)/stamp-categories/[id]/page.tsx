import {
  StampCategoryForm,
  deleteStampCategoryAction,
  stampCategoryMessages,
} from 'features/stamp-categories'
import { getStampCategory } from 'features/stamp-categories/api'
import { DeleteButton } from 'shared/ui/DeleteButton/delete-button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

type Props = { params: Promise<{ id: string }> }

export default async function EditStampCategoryPage({ params }: Props) {
  const { id } = await params
  const category = await getStampCategory(id)

  return (
    <>
      <PageHeader
        title={stampCategoryMessages.editTitle}
        actions={<DeleteButton action={deleteStampCategoryAction.bind(null, id)} />}
      />
      <StampCategoryForm category={category} />
    </>
  )
}
