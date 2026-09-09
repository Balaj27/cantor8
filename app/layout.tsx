import type { Metadata } from 'next';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';
import '../styles/embeds.css';
import '../styles/theme-overrides.css';   // <-- add this line

export const metadata: Metadata = {
  title: 'Artifex Labs: Enterprise Infrastructure for Canton Network',
  description:
    'Unified infrastructure for institutional digital asset operations on Canton. Issuance, custody, execution & settlement in one configurable system.',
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