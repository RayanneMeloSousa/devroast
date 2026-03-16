import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import {
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarRoot,
  NavbarSpacer,
} from '@/components/ui';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'devroast - paste your code. get roasted.',
  description:
    "Drop your code below and we'll rate it — brutally honest or full roast mode",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg-page`}
      >
        <NavbarRoot>
          <NavbarLogo />
          <NavbarSpacer />
          <NavbarLinks>
            <NavbarLink href="/leaderboard">leaderboard</NavbarLink>
          </NavbarLinks>
        </NavbarRoot>
        <main>{children}</main>
      </body>
    </html>
  );
}
