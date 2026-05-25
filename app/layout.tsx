import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Sans } from 'next/font/google';
import './globals.css';

/* -----------------------------------------------------------
   Fonts
   -----------------------------------------------------------
   Inter             → body / UI sans  (--font-inter)
   Instrument Sans   → display, italic accents
                        (--font-display-family)

   Satoshi (the originally-specified display face) is a
   licensed font and not available via next/font/google. To
   swap it in later, replace the Instrument_Sans block with
   a `next/font/local` definition pointing at Satoshi-Variable.woff2
   and keep the same `variable` name. Nothing else needs to
   change — globals.css already wires `--font-display-family`
   into the `font-display` utility.
----------------------------------------------------------- */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const display = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-display-family',
  display: 'swap',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

/* -----------------------------------------------------------
   SEO metadata
----------------------------------------------------------- */
const SITE_URL = 'https://serenity-spa.example.com';
const TITLE = 'Serenity Spa — Slow rituals for fast lives';
const DESCRIPTION =
  'A modern wellness sanctuary blending nordic minimalism with time-honored ritual care — massage, sauna, sound, and quiet rooms, designed for the city you keep up with.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s · Serenity Spa',
  },
  description: DESCRIPTION,
  applicationName: 'Serenity Spa',
  keywords: [
    'spa',
    'wellness',
    'massage',
    'sound bath',
    'sauna',
    'ritual care',
    'quiet rooms',
  ],
  authors: [{ name: 'Serenity Spa' }],
  creator: 'Serenity Spa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Serenity Spa',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f1e7' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1726' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cream font-sans text-ink antialiased selection:bg-lavender selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
