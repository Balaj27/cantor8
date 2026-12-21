import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import ProductDetail from '@/components/ProductDetail';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';
import { PRODUCT_DETAILS, getProductDetail } from '@/lib/products-detail';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCT_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductDetail(slug);
  if (!p) return {};
  return {
    title: `${p.title} • Artifex Labs`,
    description: p.ogDesc,
    openGraph: {
      title: `${p.title} • Artifex Labs`,
      description: p.ogDesc,
      url: `/product/${p.slug}`,
      siteName: 'Artifex Labs',
      type: 'website',
      images: [{ url: '/artifex-meta.png', alt: `${p.title} • Artifex Labs` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${p.title} • Artifex Labs`,
      description: p.ogDesc,
      images: ['/artifex-meta.png'],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductDetail(slug);
  if (!product) notFound();

  return (
    <>
      <Header />
      <ProductDetail p={product} />
      <section data-section="light">
        <CtaSection />
        <Footer />
      </section>
    </>
  );
}