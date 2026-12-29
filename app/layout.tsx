import type { Metadata } from 'next';
import { Fira_Code, Outfit, Work_Sans } from 'next/font/google';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { InterestProvider } from '@/components/Interest';
import { PointerEffects } from '@/components/PointerEffects';
import './globals.css';

const display = Outfit({ subsets: ['latin'], variable: '--font-display' });
const sans = Work_Sans({ subsets: ['latin'], variable: '--font-sans' });
const mono = Fira_Code({ subsets: ['latin'], weight: '500', variable: '--font-mono', preload: false });

const title = 'Symbris Global | Conferences, Awards, Media & Community Events';
const description = 'Symbris Global is an events and experiences company creating conferences, summits, exhibitions, awards, media platforms and community events.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: 'website', title, description, images: ['https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=70'] },
  icons: { icon: { url: '/assets/img/symbris-mark.svg', type: 'image/svg+xml' } }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-ink-950 font-sans text-slate-200 antialiased">
        <InterestProvider>
          <Header />
          {children}
          <Footer />
          <PointerEffects />
        </InterestProvider>
        {/* Settings and event data: window.SITE and window.Store */}
        <Script src="/assets/js/site-config.js" strategy="beforeInteractive" />
        <Script src="/assets/js/store.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
