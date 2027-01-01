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
    default: "Flytics",
    // A fixed template keeps child routes from adding their own tab text.
    template: "Flytics",
  },
  description:
    "Flytics delivers enterprise data engineering, analytics, and AI. Our partnerships include Databricks, Oracle, and Anthropic’s Claude Partner Network.",
  keywords: [
    "data platform modernisation",
    "Oracle to Databricks migration",
    "Databricks partner",
    "Oracle partner",
    "Claude Partner Network",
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
      "Clear data. Better decisions. Enterprise data engineering on Databricks and Oracle, with AI-driven analytics using Claude.",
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
      "Enterprise data engineering and analytics with Oracle, Databricks, and Anthropic’s Claude Partner Network.",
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
          <main id="main-content" className="flex-1 bg-white">
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
