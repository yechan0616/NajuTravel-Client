import { getStampQrPng } from 'features/stamps/api'

type Context = { params: Promise<{ id: string }> }

export async function GET(_: Request, { params }: Context) {
  const { id } = await params
  const { stamp, png } = await getStampQrPng(id)

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Content-Disposition': `attachment; filename="stamp-${stamp.id}.png"`,
      'Cache-Control': 'no-store',
    },
  })
}
