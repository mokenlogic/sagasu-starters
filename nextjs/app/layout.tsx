import type { ReactNode } from 'react'
import Script from 'next/script'

export const metadata = { title: 'Sagasu Next.js starter' }
// Read SAGASU_SITE_ID when the page is served, not when the app is built.
export const dynamic = 'force-dynamic'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 720, margin: '40px auto', padding: '0 20px' }}>
        {children}
        {/* Load the probe on public pages only. Keep it off login, account, checkout and admin layouts. */}
        <Script
          src="https://sagasu.ai/sdk/probe.js"
          strategy="afterInteractive"
          data-site-id={process.env.SAGASU_SITE_ID || ''}
          data-endpoint="/api/sagasu-proxy"
          data-lang="en"
        />
      </body>
    </html>
  )
}
