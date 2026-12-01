import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "@fontsource-variable/cascadia-code";
import "./globals.css";
import { Providers } from "@/components/providers";
import { absoluteUrl, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Quick Slides · Algorithm Revision",
    template: "%s · Quick Slides",
  },
  description:
    "Dense, visual, single-screen revision slides for algorithm patterns and problems.",
  applicationName: "Quick Slides",
  keywords: ["algorithms", "data structures", "revision", "cycle sort", "interview prep"],
  openGraph: {
    type: "website",
    title: "Quick Slides",
    description: "Reconstruct an algorithm from one crisp visual slide.",
    url: absoluteUrl("/"),
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
