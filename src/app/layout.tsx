import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@xyflow/react/dist/style.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import { AppHeader } from "@/components/app-header";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leetcode-quick-slides.vercel.app"),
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
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <Providers>
          <AppHeader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
