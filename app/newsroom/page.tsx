import type { Metadata } from 'next';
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
  other: { 'theme-color': '#FFFFFF' },
};

export default function NewsroomRoute() {
  return (
    <div data-section="light" className="light--theme" style={{ background: '#ffffff' }}>
      <NewsroomPage />
      <CtaSection />
      <Footer />
    </div>
  );
}
