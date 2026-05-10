import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Maxcure Healthcare LTD | Digital Healthcare Platform Bangladesh',
  description: 'Maxcure Healthcare LTD — Bangladesh\'s trusted digital healthcare platform. Book online doctor consultations, home healthcare visits, emergency ambulance, and international medical support.',
  keywords: 'healthcare bangladesh, online doctor consultation, ambulance dhaka, home doctor visit, digital prescription, maxcure',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1d5fda',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ScrollReveal />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
