export default function AboutPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Datam",
    url: "https://datam.com",
    logo: "https://datam.com/logo.png",
    description:
      "Datam is a data solutions company providing intelligent analytics, processing, and insights to organizations worldwide.",
    sameAs: ["https://www.instagram.com/datam", "https://www.linkedin.com/company/datam"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Miami",
      addressRegion: "FL",
      addressCountry: "US",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-555-555-5555",
        contactType: "customer service",
      },
    ],
    areaServed: [
      { "@type": "Place", name: "Miami" },
      { "@type": "Place", name: "Los Angeles" },
      { "@type": "Place", name: "New York" },
      { "@type": "Place", name: "Canada" },
      { "@type": "Place", name: "United Kingdom" },
    ],
  }

  return (
    <>
      {/* SEO Schema for Google + LLMs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 px-6 md:px-12 lg:px-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">About Datam</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80">
          Transforming raw data into actionable insights for modern organizations.
        </p>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-20">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            {
              title: "Advanced Analytics",
              desc: "Transform complex datasets into clear, actionable insights with our cutting-edge analytics platform.",
            },
            {
              title: "Global Reach",
              desc: "Serving organizations in Miami, LA, New York, Canada, and the UK with world-class data solutions.",
            },
            {
              title: "Cutting-edge Technology",
              desc: "Leveraging the latest in machine learning, AI, and cloud computing for superior data processing.",
            },
            {
              title: "Data Storytelling",
              desc: "Helping organizations communicate their data insights through compelling visualizations and reports.",
            },
            {
              title: "Collaborative Workflow",
              desc: "Work directly with our data experts for seamless integration and maximum efficiency.",
            },
            {
              title: "SEO & Performance Focus",
              desc: "Optimized data solutions to enhance your organization's visibility and decision-making capabilities.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-neutral-800 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="opacity-80">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-center text-white px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Data?</h2>
        <p className="text-lg opacity-80 mb-8">Let Datam unlock the power of your organization's data.</p>
        <a
          href="/contact"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-neutral-200 transition-all"
        >
          Get in Touch
        </a>
      </section>
    </>
  )
}
