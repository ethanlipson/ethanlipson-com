import './globals.css';
import type { Metadata } from 'next';
import { Raleway } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';

// 600 is included for <b>/<strong>, which globals.css pins to semibold —
// the closest real face to the synthetic bold the pre-Next-16 site rendered.
const raleway = Raleway({
  subsets: ['latin'],
  weight: ['500', '600', '800'],
  variable: '--font-raleway',
});

export const metadata: Metadata = {
  title: 'Ethan Lipson',
  description: "Ethan Lipson's personal website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${raleway.variable} font-small`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
