import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingNavbar from "@/components/layout/FloatingNavbar";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/layout/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flytics.com"),
  title: {
    default: "Flytics | Ease of Business Decision | Oracle & Databricks Partner",
    template: "%s | Flytics",
  },
  description:
    "Data architecture and artificial intelligence. We help enterprise teams turn disparate operational data into reliable systems for strategy, automation, and long-term stability. Databricks Certified Partner and Oracle Partner Network.",
  keywords: [
    "data platform modernisation",
    "Oracle to Databricks migration",
    "Databricks partner",
    "Oracle partner",
    "supply chain analytics",
    "utility analytics",
    "lakehouse architecture",
    "business intelligence",
  ],
  authors: [{ name: "Flytics Technologies" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://flytics.com",
    siteName: "Flytics",
    title: "Flytics | Ease of Business Decision",
    description:
      "Clear data. Better decisions. Data engineering, analytics, integration and AI on Databricks and Oracle.",
    images: [
      {
        url: "/brand/logo_03.png",
        width: 1200,
        height: 630,
        alt: "Flytics Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flytics | Ease of Business Decision",
    description:
      "Enterprise data solutions powered by official Oracle and Databricks partnerships.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-white text-[#0F172A] selection:bg-[#72A6D9]/30">
        <a href="#main-content" className="skip-to-content sr-only focus:not-sr-only">
          Skip to main content
        </a>
        <LenisProvider>
          <FloatingNavbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
