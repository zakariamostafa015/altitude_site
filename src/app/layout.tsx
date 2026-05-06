import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/utils';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ALTITUDE - Fashion for Tall Women',
  description: 'Fashion engineered for women 173 cm and above. Every hem, every inseam, and every proportion is designed with tall women as the standard.',
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
