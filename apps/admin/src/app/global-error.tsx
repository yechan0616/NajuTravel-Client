'use client'

import { messages } from 'shared/lib/messages'

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang='ko'>
      <body>
        <h1>{messages.error.title}</h1>
        <button type='button' onClick={reset}>
          {messages.error.retry}
        </button>
      </body>
    </html>
  )
}
