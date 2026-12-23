import { ReactNode } from 'react';
import { geistMono, geistSans } from '../lib/fonts';
import './globals.css';

// Re-export metadata from a separate file so Next.js picks it 
// up for <head> while keeping layout.tsx clean
export { metadata } from '@/metaseodata/main-layout-meta-data';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
