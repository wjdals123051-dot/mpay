
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'W PAY — Crypto Onramp + Wallet',
  description: 'W PAY — Crypto Onramp + Wallet',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
