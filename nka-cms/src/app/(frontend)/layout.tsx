import React from 'react'

export const metadata = {
  title: 'NKA — Nusa Karya Arindo',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
