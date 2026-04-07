export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT Nusa Karya Arindo",
  alternateName: "NKA",
  url: baseUrl,
  logo: `${baseUrl}/images/logo-nka-white.png`,
  description:
    "PT Nusa Karya Arindo (NKA) is an Indonesian nickel mining company and subsidiary of PT ANTAM Tbk, operating mining concessions spanning 15,000+ hectares in Halmahera Timur, Maluku Utara.",
  foundingDate: "2012",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 2000,
    unitText: "employees",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "ANTAM Office Park, Tower B, Lt.9, Jl. TB Simatupang No.1",
    addressLocality: "Tanjung Barat, Jagakarsa",
    addressRegion: "DKI Jakarta",
    postalCode: "12530",
    addressCountry: "ID",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "Indonesian"],
  },
  parentOrganization: {
    "@type": "Organization",
    name: "PT ANTAM Tbk",
    url: "https://www.antam.com",
  },
  sameAs: [
    "https://www.instagram.com/naborhutearindo",
    "https://www.linkedin.com/company/pt-nusa-karya-arindo",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PT Nusa Karya Arindo",
  alternateName: "NKA",
  url: baseUrl,
};

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
