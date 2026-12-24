/* The <html> document shared by the English and Polish root layouts. */
import type { Metadata, Viewport } from 'next';
import './globals.css';
import '@/components/ui/ui.css';
import '@/components/site.css';
import '@/components/offers.css';
import '@/components/tools.css';
import { SharedWidgets } from '@/components/SharedWidgets';
import { THEME_SCRIPT } from '@/components/ThemeButton';
import { SITE } from '@/lib/routes';
import type { Locale } from '@/lib/types';

const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
/** React needs eval in development only. */
const policy = process.env.NODE_ENV === 'development' ? CSP.replace("script-src 'self'", "script-src 'self' 'unsafe-eval'") : CSP;

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: 'Dawid Olko', url: 'https://dawidolko.pl' }],
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  referrer: 'strict-origin-when-cross-origin',
};
export const rootViewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#1c2433' }] };

export function Document({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={policy} />
        <link rel="preload" href="/fonts/bitrecruit-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="manifest" href={lang === 'pl' ? '/pl/site.webmanifest' : '/site.webmanifest'} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script src="/pwa.js" defer></script>
      </head>
      <body>{children}<SharedWidgets /></body>
    </html>
  );
}
