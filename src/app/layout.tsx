// Root layout providing dark mode typography, shared page wrapper, and sticky Navbar.
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import {
  sanityFetch,
  SITE_SETTINGS_QUERY,
  type SiteSettings,
} from "@/lib/sanity";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gaber Tahoon",
  description: "Portfolio website of Gaber Tahoon.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await sanityFetch<SiteSettings | null>({
    query: SITE_SETTINGS_QUERY,
  });

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Navbar name={settings?.name} resumeUrl={settings?.resumeUrl} />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
