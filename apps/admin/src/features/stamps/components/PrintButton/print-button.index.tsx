'use client'

import { Button } from 'shared/ui/Button/button.index'

export function PrintButton({ label }: { label: string }) {
  return (
    <Button variant='primary' onClick={() => window.print()}>
      {label}
    </Button>
  )
}
