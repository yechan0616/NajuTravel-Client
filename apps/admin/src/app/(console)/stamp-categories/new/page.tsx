import { StampCategoryForm, stampCategoryMessages } from 'features/stamp-categories'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

export default function NewStampCategoryPage() {
  return (
    <>
      <PageHeader title={stampCategoryMessages.newTitle} />
      <StampCategoryForm />
    </>
  )
}
