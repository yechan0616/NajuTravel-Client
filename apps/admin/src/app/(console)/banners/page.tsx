import { BannerTable, bannerMessages } from 'features/banners'
import { getBanners } from 'features/banners/api'
import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

export default async function BannersPage() {
  const banners = await getBanners()

  return (
    <>
      <PageHeader
        title={bannerMessages.title}
        description={bannerMessages.description}
        actions={
          <ButtonLink variant='primary' href='/banners/new'>
            {messages.action.create}
          </ButtonLink>
        }
      />
      <BannerTable banners={banners} />
    </>
  )
}
