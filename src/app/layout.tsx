import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import SchemaMarkup from "@/components/SchemaMarkup";

const dmSans = DM_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Roseville House Dental Practice | Dentist in Gloucester",
    template: "%s | Roseville House Dental Practice",
  },
  description:
    "A friendly, family dental practice in Hucclecote, Gloucester providing exceptional care for over 40 years. NHS and private dentistry. Book your appointment today.",
  metadataBase: new URL("https://www.rosevilledental.co.uk"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.rosevilledental.co.uk",
    siteName: "Roseville House Dental Practice",
    title: "Roseville House Dental Practice | Dentist in Gloucester",
    description:
      "A friendly, family dental practice in Hucclecote, Gloucester providing exceptional care for over 40 years.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roseville House Dental Practice | Dentist in Gloucester",
    description:
      "A friendly, family dental practice in Hucclecote, Gloucester providing exceptional care for over 40 years.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <SchemaMarkup />
      </head>
      <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
