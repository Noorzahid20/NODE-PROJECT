import type { Metadata } from 'next';
import { DM_Sans, Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { PersonJsonLd } from '@/components/seo/PersonJsonLd';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';
import './globals.scss';

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${PERSONAL_INFO.name} — Full-Stack Developer, UI/UX Designer & Video Editor`,
    template: SITE_CONFIG.titleTemplate,
  },
  description:
    'Personal portfolio of Jahid Musalman, a BCSIT student at Medhavi College, Nepal building full-stack MERN web applications, UI/UX design systems, and creative video stories.',
  keywords: [
    'Jahid Musalman',
    'Personal Portfolio',
    'Software Developer',
    'Full-Stack Web Developer',
    'Web Development',
    'Frontend Development',
    'Backend Development',
    'UI/UX Design',
    'Product Design',
    'Creative Media Production',
    'Nepal',
  ],
  authors: [{ name: PERSONAL_INFO.name, url: SITE_CONFIG.siteUrl }],
  creator: PERSONAL_INFO.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.siteName,
    title: `${PERSONAL_INFO.name} — Full-Stack Developer, UI/UX Designer & Video Editor`,
    description:
      'BCSIT student at Medhavi College, Nepal exploring full-stack web development, UI/UX product design, and creative media production.',
    images: [
      {
        url: PERSONAL_INFO.heroPortrait.src,
        width: PERSONAL_INFO.heroPortrait.width,
        height: PERSONAL_INFO.heroPortrait.height,
        alt: PERSONAL_INFO.heroPortrait.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.name} — Personal Portfolio`,
    description:
      'Multidisciplinary technology student and builder across software development, UI/UX design, and creative media.',
    images: [PERSONAL_INFO.heroPortrait.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${dmSans.variable} ${geistMono.variable}`}
    >
      <body>
        <PersonJsonLd />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="page-shell">
          <Navbar />
          <main id="main-content" className="page-main">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
