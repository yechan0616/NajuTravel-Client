import 'server-only'

import QRCode from 'qrcode'

export const qrPayload = (qrCode: string) => `naju://stamp/${qrCode}`

const OPTIONS = { errorCorrectionLevel: 'M', margin: 2 } as const
const PNG_WIDTH = 1024

export const qrSvg = (qrCode: string) =>
  QRCode.toString(qrPayload(qrCode), { ...OPTIONS, type: 'svg' })

export const qrPng = (qrCode: string) =>
  QRCode.toBuffer(qrPayload(qrCode), { ...OPTIONS, width: PNG_WIDTH })
