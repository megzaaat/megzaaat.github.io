import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://megzaaat.github.io'),
  title: 'Ahmed Magdy Asker — Senior Software Engineer — Full Stack',
  description:
    'Senior Software Engineer with 7+ years of software development experience across web, APIs, native and cross-platform mobile, and engineering leadership in fintech, real estate, and healthcare.',
  keywords: [
    'Ahmed Magdy Asker',
    'Senior Software Engineer — Full Stack',
    'Full Stack Engineer',
    'React',
    'Next.js',
    'Dart',
    'iOS',
    'Android',
  ],
  authors: [{ name: 'Ahmed Magdy Asker', url: 'https://github.com/megzaaat' }],
  creator: 'Ahmed Magdy Asker',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Ahmed Magdy Asker — Senior Software Engineer — Full Stack',
    description:
      'Full-stack engineering across web, APIs, and mobile. 7+ years delivering fintech, real estate, and healthcare products.',
    siteName: 'Ahmed Magdy Asker',
    images: [
      {
        url: '/og-full-stack.png',
        width: 1200,
        height: 630,
        alt: 'Ahmed Magdy Asker — Senior Software Engineer — Full Stack. Web, APIs, mobile, and engineering leadership.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Magdy Asker — Senior Software Engineer — Full Stack',
    description:
      'Full-stack engineering across web, APIs, and mobile. 7+ years delivering fintech, real estate, and healthcare products.',
    images: ['/og-full-stack.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
