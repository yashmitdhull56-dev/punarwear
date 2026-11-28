import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import Script from 'next/script';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { AuthGate } from '@/components/auth/AuthGate';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Punarwear | Indian Resale Marketplace for Pre-Owned Clothes',
  description:
    "Wear it again. India's trusted resale marketplace for pre-loved clothes. Verified raw daylight videos, platform escrow, 5-day return protection, and 100% anonymous transactions.",
  keywords: [
    'Punarwear',
    'Indian resale marketplace',
    'pre-owned clothes',
    'thrift India',
    'second hand sarees',
    'sustainable fashion India',
    'preloved kurtas',
  ],
  openGraph: {
    title: 'Punarwear — Wear it again.',
    description: 'Buy and sell pre-owned Indian fashion with verified raw daylight videos and 5-day return escrow.',
    siteName: 'Punarwear',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#222222]">
        <Suspense fallback={null}>
          <AuthGate>
            <Suspense fallback={<div className="h-16 bg-[#FAF7F2] border-b border-[#E6E1D8]" />}>
              <Header />
            </Suspense>
            <main className="flex-1 pb-16 sm:pb-0">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <MobileNav />
            </Suspense>
          </AuthGate>
        </Suspense>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
