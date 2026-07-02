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
  metadataBase: new URL("https://jobsolutionsllc.com"),
  title: {
    default: "JobSolutions LLC | Hiring and Workforce Solutions",
    template: "%s | JobSolutions LLC",
  },
  description:
    "JobSolutions LLC helps employers hire faster and supports job seekers with clear, responsive recruiting.",
  openGraph: {
    title: "JobSolutions LLC",
    description:
      "Hiring and workforce solutions for direct hire, contract, and project-based roles.",
    url: "https://jobsolutionsllc.com",
    siteName: "JobSolutions LLC",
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
