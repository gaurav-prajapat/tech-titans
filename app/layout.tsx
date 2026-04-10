import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: 'Tech Titans – Website & Application Solutions',
    template: '%s | Tech Titans'
  },
  description: 'Tech Titans builds cutting-edge websites, mobile apps, and SaaS solutions. From stunning corporate sites to powerful applications — we transform your vision into digital reality.',
  keywords: ['web development', 'mobile apps', 'SaaS development', 'e-commerce solutions', 'UI/UX design', 'Tech Titans', 'Indore', 'React', 'Next.js'],
  authors: [{ name: 'Tech Titans', url: 'https://techtitans.in' }],
  creator: 'Tech Titans',
  publisher: 'Tech Titans',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://techtitans.in'),
  alternates: {
    canonical: 'https://techtitans.in',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://techtitans.in',
    title: 'Tech Titans – Digital Transformation Partner',
    description: 'Full-service digital agency specializing in bespoke websites and applications that elevate brands and accelerate business growth.',
    siteName: 'Tech Titans',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tech Titans – Website & Application Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Titans – Website & Application Solutions',
    description: 'Building the digital future for your business',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '', // Add your Google verification code
  },
  category: 'Technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Tech Titans',
    url: 'https://techtitans.in',
    logo: 'https://techtitans.in/logo.svg',
    description: 'Full-service digital agency specializing in creating bespoke websites and applications that elevate brands and accelerate business growth.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-98765-43210',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: 'English',
    },
    sameAs: [
      'https://linkedin.com/company/techtitans',
      'https://twitter.com/techtitans',
      'https://instagram.com/techtitans',
    ],
  };

  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
