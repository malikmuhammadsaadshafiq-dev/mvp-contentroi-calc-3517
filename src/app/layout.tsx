import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ContentROI Calc - Low Views, High Revenue',
  description: 'Calculate how low-view content generates high SaaS revenue',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-mono antialiased">
        {children}
      </body>
    </html>
  )
}