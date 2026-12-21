import type { Metadata } from 'next';
import CareerHero from '@/components/CareerHero';
import CareerContent from '@/components/CareerContent';
import CareerPositions from '@/components/CareerPositions';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Careers • Artifex Labs',
  description:
    'Join Artifex Labs to build Canton-based financial infrastructure. We value clarity, ownership, and thoughtful execution. View open roles.',
  openGraph: {
    title: 'Careers • Artifex Labs',
    description:
      'Join Artifex Labs to build Canton-based financial infrastructure. We value clarity, ownership, and thoughtful execution. View open roles.',
    url: '/career',
    siteName: 'Artifex Labs',
    type: 'website',
    images: [{ url: '/artifex-meta.png', alt: 'Careers • Artifex Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers • Artifex Labs',
    description:
      'Join Artifex Labs to build Canton-based financial infrastructure. We value clarity, ownership, and thoughtful execution. View open roles.',
    images: ['/artifex-meta.png'],
  },
  other: { 'theme-color': '#FFFFFF' },
};

export default function CareersPage() {
  return (
    <main data-section="light" className="career_light">
      <CareerHero />
      <CareerContent />
      <CareerPositions />
      <Footer />
    </main>
  );
}