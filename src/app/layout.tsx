import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CommandPalette } from '@/components/CommandPalette';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hardik Parmar — Frontend Engineer',
  description:
    'Frontend engineer shipping collaborative tools and AI interfaces. Two and a half years at Rapidise building enterprise SaaS. Open-source: Marginalia, RepoCrawler.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Hardik Parmar — Frontend Engineer',
    description: 'Frontend engineer shipping collaborative tools and AI interfaces.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf7f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-sans min-h-screen flex flex-col">
        <ThemeProvider>
          <Nav />
          <main className="flex-1 max-w-3xl mx-auto px-6 w-full relative z-[1]">{children}</main>
          <Footer />
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
