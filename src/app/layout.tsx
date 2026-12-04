// Root layout providing global typography, shared page wrapper, and global Navbar.
import type { Metadata } from "next";
import { Geist } from "next/font/google";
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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Navbar name={settings?.name} resumeUrl={settings?.resumeUrl} />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
