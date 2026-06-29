import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { CookieConsent } from "@/components/sections/cookie-consent";
import { AppRouteProgressProvider } from "@/components/providers/app-progress-provider";
import { SonnerProvider } from "@/components/providers/sonner-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harborbridgestaffing.com"),
  title: {
    default: "Harbor Bridge Staffing | Recruitment and Staffing Agency",
    template: "%s | Harbor Bridge Staffing",
  },
  description:
    "Harbor Bridge Staffing helps US employers hire dependable talent and helps job seekers find work that fits.",
  openGraph: {
    title: "Harbor Bridge Staffing",
    description:
      "US staffing agency for permanent, contract, and temp-to-hire hiring.",
    url: "https://harborbridgestaffing.com",
    siteName: "Harbor Bridge Staffing",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-[var(--color-ink)]">
        <AppRouteProgressProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CookieConsent />
          <SonnerProvider />
        </AppRouteProgressProvider>
      </body>
    </html>
  );
}
