import type { Metadata } from 'next';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';
import '../styles/embeds.css';

export const metadata: Metadata = {
  title: 'Cantor8: Enterprise Infrastructure for Canton Network',
  description:
    'Unified infrastructure for institutional digital asset operations on Canton. Issuance, custody, execution & settlement in one configurable system.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
       <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#044AB3" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}