import { BannerForm, bannerMessages } from 'features/banners'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

export default function NewBannerPage() {
  return (
    <>
      <PageHeader title={bannerMessages.newTitle} />
      <BannerForm />
    </>
  )
}
