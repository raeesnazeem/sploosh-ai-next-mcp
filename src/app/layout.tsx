import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: "My Site", template: "%s | My Site" },
  description: "My site description.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
