import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Script from "next/script";
import { Suspense } from "react";
import GoogleAnalytics from "./providers";
import { FaWhatsapp } from "react-icons/fa";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "Alchemy Landbase",
    template: "%s | Alchemy Landbase",
  },
  description:
    "Find luxury apartments, villas, and premium projects with Alchemy Landbase across India.",
  keywords: [
    "real estate",
    "apartments",
    "villas",
    "luxury homes",
    "properties in India",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alchemylandbase.com",
    siteName: "Alchemy Landbase",
    images: [
      {
        url: "https://alchemylandbase.com/hero_BG_IMG_Large.png",
        width: 1200,
        height: 630,
        alt: "Alchemy Landbase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Alchemy Landbase",
    "url": "https://alchemylandbase.com",
    "logo": "https://alchemylandbase.com/Alchemy_logo.png",
    "sameAs": [
      "https://www.linkedin.com/company/alchemy-landbase/"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "403, Baani Address One, Sector 56, Golf Course Road",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "postalCode": "122011",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7030062277",
      "contactType": "Customer Service",
      "areaServed": "IN"
    }
  };

  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="Alchemy Landbase" />
      </head>
      <body>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Suspense fallback={null}>
              <GoogleAnalytics />
            </Suspense>
          </>
        )}
        <Navbar />
        <main>{children}</main>
        <Footer />
        <a
          href="https://wa.me/919193306155"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Alchemy Landbase on WhatsApp (opens in a new tab)"
          title="Chat on WhatsApp"
          className="whatsapp-contact fixed z-[18] flex size-12 items-center justify-center rounded-full bg-[#128C4B] text-white shadow-lg ring-2 ring-white transition-colors hover:bg-[#075E54] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark sm:size-14"
        >
          <FaWhatsapp aria-hidden="true" className="size-7 sm:size-8" />
        </a>
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              style: {
                background: "#16a34a",
                color: "white",
              },
            },
            error: {
              style: {
                background: "#dc2626",
                color: "white",
              },
            },
          }}
        />
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </body>
    </html>
  );
}
