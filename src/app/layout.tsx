import type { Metadata } from 'next';
import { Manrope, Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['400', '700', '800'],
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Palora | Your Mental Wellness Sanctuary',
  description: 'Experience a transformative approach to mental health. Combining human expertise with AI-driven insights to help you breathe, grow, and thrive.',
  keywords: ['mental wellness', 'AI therapy', 'meditation', 'Palora', 'therapy platform', 'wellness sanctuary', 'mood tracking', 'Vivek Kumar'],
  authors: [{ name: 'Vivek Kumar', url: 'https://linkedin.com/in/vivek33pal' }],
  creator: 'Vivek Kumar',
  robots: { index: true, follow: true },
  openGraph: {
  // ...
    title: 'Palora | Find Your Center',
    description: 'A cutting-edge mental wellness platform offering 24/7 AI support and verified professional therapy in a digital sanctuary.',
    url: 'https://palora-wellness.com',
    siteName: 'Palora',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Palora Mental Wellness',
    description: 'A transformative approach to mental health.',
  },
};

import { AuthProvider } from '@/components/providers/AuthProvider';
import { Toaster } from 'sonner';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light sm:scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body
        className={`${manrope.variable} ${beVietnamPro.variable} bg-surface font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen antialiased`}
      >
        <AuthProvider>
          {children}
          <Toaster position="top-center" expand={false} richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
