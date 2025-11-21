import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Auth System',
  description: 'Secure authentication with OTP',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}