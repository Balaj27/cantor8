import type { Metadata } from 'next';
import CompanyHero from '@/components/CompanyHero';
import CompanyMission from '@/components/CompanyMission';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Company • Artifex Labs',
  description:
    'Artifex Labs builds blockchain infrastructure for financial institutions. Founded by engineers with expertise in financial systems and applied cryptography.',
  openGraph: {
    title: 'Company • Artifex Labs',
    description:
      'Artifex Labs builds blockchain infrastructure for financial institutions. Founded by engineers with expertise in financial systems and applied cryptography.',
    images: ['https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a061a7f0d9cd866de20d7ef_Company.jpg'],
  },
  other: { 'theme-color': '#047857' },
};

export default function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <CompanyMission />
      <div data-section="light" className="light--theme" style={{ background: '#ffffff' }}>
        <CtaSection />
        <Footer />
      </div>
    </>
  );
}