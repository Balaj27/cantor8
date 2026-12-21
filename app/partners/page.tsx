import type { Metadata } from 'next';
import PartnersHero from '@/components/PartnersHero';
import PartnersMain from '@/components/PartnersMain';
import SupportPartners from '@/components/SupportPartners';
import Testimonials from '@/components/Testimonials';
import PixelTransition from '@/components/PixelTransition';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Partners • Artifex Labs',
  description:
    'Artifex Labs partners with financial institutions and tech providers to build secure, compliant digital asset systems on Canton infrastructure.',
  openGraph: {
    title: 'Partners • Artifex Labs',
    description:
      'Artifex Labs partners with financial institutions and tech providers to build secure, compliant digital asset systems on Canton infrastructure.',
    url: '/partners',
    siteName: 'Artifex Labs',
    type: 'website',
    images: [{ url: '/artifex-meta.png', alt: 'Partners • Artifex Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Partners • Artifex Labs',
    description:
      'Artifex Labs partners with financial institutions and tech providers to build secure, compliant digital asset systems on Canton infrastructure.',
    images: ['/artifex-meta.png'],
  },
  other: { 'theme-color': '#047857' },
};

export default function PartnersPage() {
  return (
    <>
      <PartnersHero />
      <PartnersMain />
      <div className="transition_cubes">
        <PixelTransition
          from="#047857"
          to="#FFFFFF"
          accent="#CACACE"
          triggerId="partners-main"
          targetId="support-partners"
          seed={20}
        />
      </div>
      <div data-section="light" className="light--theme" style={{ background: '#ffffff' }}>
        <SupportPartners />
        <Testimonials />
        <CtaSection />
        <Footer />
      </div>
    </>
  );
}