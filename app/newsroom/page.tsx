import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsroomPage from '@/components/NewsroomPage';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Newsroom • Artifex Labs',
  description:
    'Latest news, press releases, and announcements from Artifex Labs. Stay updated on partnerships, product launches, and developments in Artifex Labs infrastructure.',
  openGraph: {
    title: 'Newsroom • Artifex Labs',
    description:
      'Latest news, press releases, and announcements from Artifex Labs. Stay updated on partnerships, product launches, and developments in Artifex Labs infrastructure.',
    images: ['https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a061a70e0c8f45ba24d9442_Newsroom.avif'],
  },
  robots: { index: false, follow: false },
  other: { 'theme-color': '#FFFFFF' },
};

// Newsroom is hidden for now. Remove the notFound() call (and restore the
// header/footer/sitemap links) to bring it back.
const NEWSROOM_HIDDEN = true;

export default function NewsroomRoute() {
  if (NEWSROOM_HIDDEN) notFound();

  return (
    <div data-section="light" className="light--theme" style={{ background: '#ffffff' }}>
      <NewsroomPage />
      <CtaSection />
      <Footer />
    </div>
  );
}
