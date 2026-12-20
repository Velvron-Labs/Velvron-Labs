import ContactSection from '@/components/ContactSection';

export const metadata = {
  title: 'Contact',
  description: 'Tell Velvron Labs what you are trying to make.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return <ContactSection heading="h1" />;
}
