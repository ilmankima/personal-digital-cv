import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Playfair_Display, Poppins } from 'next/font/google';
import {
  certificationItems,
  educationItems,
  profileData,
} from '@/data/portfolioData';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.fullName} — Telecommunications, RF, Network & AIoT Engineer`,
    template: `%s | ${profileData.fullName}`,
  },
  description: profileData.subHeadline,
  keywords: [
    'Muhammad Ilman Khakima',
    'RF Engineer Indonesia',
    'Telecommunications Engineer',
    'Rohde & Schwarz Indonesia Intern',
    'Python SCPI Automation',
    'Cisco CCNA',
    'BNSP RF Engineer',
    'AIoT Edge Computing',
    'Politeknik Negeri Semarang',
    'KRSRI Airones FX',
  ],
  authors: [{ name: profileData.fullName, url: profileData.linkedinUrl }],
  creator: profileData.fullName,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    title: `${profileData.fullName} — RF, Network & AIoT Engineering Portfolio`,
    description: profileData.subHeadline,
    siteName: `${profileData.fullName} Portfolio`,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${profileData.fullName} — Telecommunications, RF, Network & AIoT Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profileData.fullName} — RF, Network & AIoT Portfolio`,
    description: profileData.subHeadline,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#F8FAFC',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profileData.fullName,
    jobTitle: profileData.headline,
    description: profileData.subHeadline,
    email: `mailto:${profileData.email}`,
    telephone: profileData.whatsappDisplay,
    url: siteUrl,
    sameAs: [profileData.linkedinUrl],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Semarang / Kendal',
      addressRegion: 'Jawa Tengah',
      addressCountry: 'ID',
    },
    alumniOf: educationItems.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.institution,
    })),
    hasCredential: certificationItems.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title,
      credentialCategory: cert.category,
      recognizedBy: {
        '@type': 'Organization',
        name: cert.issuer,
      },
    })),
  };

  return (
    <html
      lang="id"
      className={`${playfair.variable} ${poppins.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <noscript>
          <style>{'#rf-preloader{display:none!important} main *,header *,footer *{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('mik_preloader_seen')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.skipPreloader='1';}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased selection:bg-[var(--sky)] selection:text-[var(--ink)]"
      >
        {children}
      </body>
    </html>
  );
}
