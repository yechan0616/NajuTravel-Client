import { BannerForm, bannerMessages, deleteBannerAction } from 'features/banners'
import { getBanner } from 'features/banners/api'
import { DeleteButton } from 'shared/ui/DeleteButton/delete-button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

type Props = { params: Promise<{ id: string }> }

export default async function EditBannerPage({ params }: Props) {
  const { id } = await params
  const banner = await getBanner(id)

  return (
    <>
      <PageHeader
        title={bannerMessages.editTitle}
        actions={<DeleteButton action={deleteBannerAction.bind(null, id)} />}
      />
      <BannerForm banner={banner} />
    </>
  )
}
