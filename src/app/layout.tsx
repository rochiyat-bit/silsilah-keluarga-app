import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Family Tree App - Manage Your Family History',
  description: 'A production-ready family tree application to manage and visualize your family history',
  keywords: ['family tree', 'genealogy', 'family history', 'ancestry'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.Node;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
