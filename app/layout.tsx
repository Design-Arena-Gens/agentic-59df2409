import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Noto_Sans_Devanagari } from 'next/font/google';

const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
const primary = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-primary' });

export const metadata: Metadata = {
  title: 'Dhruva ? Prakhar ? Wedding Invitation',
  description: 'Cinematic multi-scene wedding invitation',
};

export const viewport = {
  themeColor: '#0b0f14',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${primary.variable}`}>
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
