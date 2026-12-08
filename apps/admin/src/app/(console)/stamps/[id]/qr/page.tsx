import { StampQr, stampMessages } from 'features/stamps'
import { getStamp } from 'features/stamps/api'
import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

type Props = { params: Promise<{ id: string }> }

export default async function StampQrPage({ params }: Props) {
  const { id } = await params
  const stamp = await getStamp(id)

  return (
    <>
      <PageHeader
        title={stampMessages.qrTitle}
        actions={
          <ButtonLink size='sm' href='/stamps'>
            {messages.action.back}
          </ButtonLink>
        }
      />
      <StampQr stamp={stamp} />
    </>
  )
}
