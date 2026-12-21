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
    url: '/company',
    siteName: 'Artifex Labs',
    type: 'website',
    images: [{ url: '/artifex-meta.png', alt: 'Company • Artifex Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Company • Artifex Labs',
    description:
      'Artifex Labs builds blockchain infrastructure for financial institutions. Founded by engineers with expertise in financial systems and applied cryptography.',
    images: ['/artifex-meta.png'],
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