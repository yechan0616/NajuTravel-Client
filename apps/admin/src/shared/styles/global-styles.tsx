'use client'

import { Global, css, type Theme } from '@emotion/react'

const globalStyles = (theme: Theme) => css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
  }

  body {
    font-family:
      'Pretendard Variable',
      Pretendard,
      -apple-system,
      BlinkMacSystemFont,
      system-ui,
      sans-serif;
    font-size: ${theme.font.size.callout}px;
    line-height: ${theme.font.lineHeight.callout}px;
    color: ${theme.color.text.primary};
    background: ${theme.color.bg.subtle};
    -webkit-font-smoothing: antialiased;
    word-break: keep-all;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  :focus-visible {
    outline: 2px solid ${theme.color.brand.primary};
    outline-offset: 2px;
  }
`

export function GlobalStyles() {
  return <Global styles={globalStyles} />
}
