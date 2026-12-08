import type { Metadata } from 'next'

import { EmotionRegistry } from 'shared/styles/emotion-registry'
import { GlobalStyles } from 'shared/styles/global-styles'
import { messages } from 'shared/lib/messages'

export const metadata: Metadata = {
  title: messages.appName,
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='ko'>
      <body>
        <EmotionRegistry>
          <GlobalStyles />
          {children}
        </EmotionRegistry>
      </body>
    </html>
  )
}
