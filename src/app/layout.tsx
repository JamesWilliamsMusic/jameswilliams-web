import type { Metadata } from 'next';
import type { SiteSettings, HeroContent } from '@/lib/webiny/types';
import { getSiteSettings, getHero } from '@/lib/webiny/api';
import { resolveArtistName, resolveFavicon } from '@/lib/metadata/helpers';
import { AuthProvider } from '@/components/auth/AuthGuard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://jameswilliamsmusic.com';
const FALLBACK_OG_IMAGE = '/og-image.jpg';

export async function generateMetadata(): Promise<Metadata> {
  let settings: SiteSettings | null = null;
  let hero: HeroContent | null = null;
  try {
    [settings, hero] = await Promise.all([getSiteSettings(), getHero()]);
  } catch {
    // CMS unreachable — use defaults
  }

  const artistName = resolveArtistName(settings);
  const faviconUrl = resolveFavicon(settings);
  const description = `Official website of ${artistName} — music, shows, and merch.`;
  const ogImage = hero?.backgroundImage ?? FALLBACK_OG_IMAGE;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: artistName, template: `${artistName} | %s` },
    description,
    icons: { icon: faviconUrl },
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: artistName,
      title: artistName,
      description,
      url: SITE_URL,
      images: [{ url: ogImage, width: 1200, height: 630, alt: artistName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: artistName,
      description,
      images: [ogImage],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
