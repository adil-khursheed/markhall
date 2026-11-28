import type { Metadata } from 'next'
import React from 'react'
import { Oswald } from 'next/font/google'
import './globals.css'

const condensed = Oswald({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-condensed-loaded',
  weight: ['400', '500', '600', '700'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://markhall.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Markhall · AI doubt solver and mock tests for Class 9–10',
  description:
    'Markhall answers Class 9–10 CBSE, ICSE and UP Board doubts step by step, with maths checked by code, chapter practice, and mock tests marked like a board examiner.',
  keywords: [
    'Class 9 doubt solver',
    'Class 10 doubt solver',
    'CBSE mock test',
    'ICSE mock test',
    'UP Board study desk',
    'step-by-step maths solver',
    'board exam revision',
    'Markhall',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Markhall',
    title: 'Markhall · AI doubt solver and mock tests for Class 9–10',
    description:
      'Step-by-step doubt solving with maths checked by code, chapter practice, and board-style mock tests for Class 9–10 CBSE, ICSE and UP Board.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Markhall · AI doubt solver and mock tests for Class 9–10',
    description:
      'Step-by-step doubt solving with maths checked by code, chapter practice, and board-style mock tests for Class 9–10 CBSE, ICSE and UP Board.',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html className={condensed.variable} lang="en">
      <body>{children}</body>
    </html>
  )
}
