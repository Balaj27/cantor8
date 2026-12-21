import type { Metadata } from 'next';
import ProductsStack from '@/components/ProductsStack';
import PixelTransition from '@/components/PixelTransition';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Products • Artifex Labs',
  description:
    'Institutional digital asset infrastructure: custody, issuance, yield, settlement, smart contracts, validator nodes & liquidity solutions on Canton Network.',
  openGraph: {
    title: 'Products • Artifex Labs',
    description:
      'Institutional digital asset infrastructure: custody, issuance, yield, settlement, smart contracts, validator nodes & liquidity solutions on Canton Network.',
    url: '/products',
    siteName: 'Artifex Labs',
    type: 'website',
    images: [{ url: '/artifex-meta.png', alt: 'Products • Artifex Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Products • Artifex Labs',
    description:
      'Institutional digital asset infrastructure: custody, issuance, yield, settlement, smart contracts, validator nodes & liquidity solutions on Canton Network.',
    images: ['/artifex-meta.png'],
  },
  other: { 'theme-color': '#000000' },
};

export default function ProductsPage() {
  return (
    <div className="products_page">
      <ProductsStack />

      <section id="product-transition" className="product_transition">
        <PixelTransition
          from="#000000"
          to="#FFFFFF"
          accent="#047857"
          triggerId="product-transition"
          targetId="cta-section"
          seed={10}
        />
      </section>

      <div data-section="light" className="light--theme" style={{ background: '#ffffff' }}>
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}