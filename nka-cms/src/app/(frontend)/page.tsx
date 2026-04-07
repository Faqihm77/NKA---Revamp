import React from 'react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>NKA CMS</h1>
      <p>Content Management System for Nusa Karya Arindo</p>
      <p><Link href="/admin">Go to Admin Panel →</Link></p>
    </div>
  )
}
