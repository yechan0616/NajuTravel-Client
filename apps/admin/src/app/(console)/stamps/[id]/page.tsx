import { getStampCategories } from 'features/stamp-categories/api'
import { StampForm, deleteStampAction, stampMessages } from 'features/stamps'
import { getStamp } from 'features/stamps/api'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { DeleteButton } from 'shared/ui/DeleteButton/delete-button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

type Props = { params: Promise<{ id: string }> }

export default async function EditStampPage({ params }: Props) {
  const { id } = await params
  const [stamp, categories] = await Promise.all([getStamp(id), getStampCategories()])

  return (
    <>
      <PageHeader
        title={stampMessages.editTitle}
        actions={
          <>
            <ButtonLink size='sm' href={`/stamps/${id}/qr`}>
              {stampMessages.qr}
            </ButtonLink>
            <DeleteButton action={deleteStampAction.bind(null, id)} />
          </>
        }
      />
      <StampForm stamp={stamp} categories={categories} />
    </>
  )
}
