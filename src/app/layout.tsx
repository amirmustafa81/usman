import type { Metadata } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import './globals.css';
import { Header, Footer } from '@/components/ui';
const origin = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  metadataBase: new URL(origin || 'http://localhost:3000'),
  title: { default: 'Unique Lab — Engineering Digital Possibilities', template: '%s' },
  description:
    'Thoughtful design and reliable engineering for websites, custom software, and mobile applications.',
  icons: { icon: '/brand/monogram.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Unique Lab',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Unique Lab — Engineering Digital Possibilities',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: !!origin, follow: !!origin },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Unique Lab',
              description:
                'A software development company focused on websites, custom software, and mobile applications.',
              ...(origin ? { url: origin, logo: origin + '/brand/logo-light.svg' } : {}),
            }).replaceAll('<', '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
