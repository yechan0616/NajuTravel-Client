const STAMP_QR = /^naju:\/\/stamp\/([0-9A-Za-z]{22})$/

export const parseStampCode = (data: string) => STAMP_QR.exec(data.trim())?.[1] ?? null
