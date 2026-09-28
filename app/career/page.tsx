import type { Metadata } from 'next';
import CareerHero from '@/components/CareerHero';
import CareerContent from '@/components/CareerContent';
import CareerPositions from '@/components/CareerPositions';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Careers • Cantor8',
  description:
    'Join Cantor8 to build Canton-based financial infrastructure. We value clarity, ownership, and thoughtful execution. View open roles.',
  openGraph: {
    title: 'Careers • Cantor8',
    description:
      'Join Cantor8 to build Canton-based financial infrastructure. We value clarity, ownership, and thoughtful execution. View open roles.',
    images: ['https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a061a7023aa692684ac20c0_Career.avif'],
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