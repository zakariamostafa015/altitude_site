import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ALTITUDE - Fashion for Tall Women',
  description: 'Fashion engineered for women 173 cm and above. Every hem, every inseam — designed with your proportions as the standard, not the exception.',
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
