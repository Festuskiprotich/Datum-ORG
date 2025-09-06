import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Pricing } from "@/components/pricing"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export default function Page() {
  // Structured data for pricing
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://datam.com/#pricing",
    name: "Data Solutions Pricing Plans",
    description:
      "Data analytics and solutions pricing plans - Starter, Professional, and Enterprise packages for all business needs",
    url: "https://datam.com/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "Data Solutions Services",
      description: "Professional data analytics and solutions services with three pricing tiers",
      offers: [
        {
          "@type": "Offer",
          name: "Starter Plan",
          price: "2999",
          priceCurrency: "USD",
          description: "Basic data analytics setup with dashboard and reporting",
        },
        {
          "@type": "Offer",
          name: "Professional Plan",
          price: "7999",
          priceCurrency: "USD",
          description: "Advanced analytics with custom integrations and ML insights",
        },
        {
          "@type": "Offer",
          name: "Enterprise Plan",
          price: "19999",
          priceCurrency: "USD",
          description: "Full-scale data transformation with dedicated support",
        },
      ],
    },
  }

  // Structured data for main page
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://datam.com/",
    name: "Datam | Data Solutions Made Simple, Reliable & Scalable",
    description:
      "From data analytics to full-scale data transformations, Datam delivers data solutions that are fast, consistent, and built to drive your business forward.",
    url: "https://datam.com/",
    mainEntity: {
      "@type": "Organization",
      name: "Datam",
      url: "https://datam.com",
      sameAs: ["https://twitter.com/datam", "https://linkedin.com/company/datam", "https://instagram.com/datam"],
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://datam.com/#pricing",
        name: "Pricing Section",
        url: "https://datam.com/#pricing",
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <Features />
        <LogoMarquee />
        <Pricing />
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
