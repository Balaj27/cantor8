import type { Metadata } from 'next';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';
import '../styles/embeds.css';
import '../styles/theme-overrides.css';   // <-- add this line

const siteUrl = 'https://artifexlabs.co';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Artifex Labs | Software Engineering & AI Development',
  description:
    'Artifex Labs provides custom software development, AI engineering, embedded systems and dedicated engineering talent for businesses worldwide.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Artifex Labs | Software Engineering & AI Development',
    description:
      'Artifex Labs provides custom software development, AI engineering, embedded systems and dedicated engineering talent for businesses worldwide.',
    url: siteUrl,
    siteName: 'Artifex Labs',
    type: 'website',
    images: ['/artifex-meta.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artifex Labs | Software Engineering & AI Development',
    description:
      'Artifex Labs provides custom software development, AI engineering, embedded systems and dedicated engineering talent for businesses worldwide.',
    images: ['/artifex_labs-nobg.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Artifex Labs',
      url: siteUrl,
      logo: `${siteUrl}/artifex-meta.png`,
      description: metadata.description,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Artifex Labs',
      url: siteUrl,
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <meta name="theme-color" content="#047857" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
