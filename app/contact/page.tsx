import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contact • Artifex Labs',
  description:
    'Get in touch with Artifex Labs for partnerships, product inquiries, integrations, or general questions. Connect with our team for digital asset solutions.',
  openGraph: {
    title: 'Contact • Artifex Labs',
    description:
      'Get in touch with Artifex Labs for partnerships, product inquiries, integrations, or general questions. Connect with our team for digital asset solutions.',
    url: '/contact',
    siteName: 'Artifex Labs',
    type: 'website',
    images: [{ url: '/artifex-meta.png', alt: 'Contact • Artifex Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact • Artifex Labs',
    description:
      'Get in touch with Artifex Labs for partnerships, product inquiries, integrations, or general questions. Connect with our team for digital asset solutions.',
    images: ['/artifex-meta.png'],
  },
  other: { 'theme-color': '#047857' },
};

export default function ContactRoute() {
  return (
    <>
      <ContactPage />
      <Footer />
    </>
  );
}