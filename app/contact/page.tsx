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
    images: ['https://cdn.prod.website-files.com/697b3b78220c15e1a8ecaeb2/6a061a70b192c4393899cfcf_Contact.avif'],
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