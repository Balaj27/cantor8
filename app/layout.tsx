import type { Metadata } from 'next';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';
import '../styles/embeds.css';
import '../styles/theme-overrides.css';   // <-- add this line

export const metadata: Metadata = {
  title: 'Artifex Labs | Deeptech Talent',
  description:
    'Pakistan’s top deeptech talent. Backed by the Government and top academiaL we build frontier software, firmware & physical AI.',
  openGraph: {
    title: 'Artifex Labs | Deeptech Talent',
    description:
      'Pakistan’s top deeptech talent. Backed by the Government and top academiaL we build frontier software, firmware & physical AI.',
    images: ['/artifex_labs-green-nobg.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artifex Labs | Deeptech Talent',
    description:
      'Pakistan’s top deeptech talent. Backed by the Government and top academiaL we build frontier software, firmware & physical AI.',
    images: ['/artifex_labs-nobg.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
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