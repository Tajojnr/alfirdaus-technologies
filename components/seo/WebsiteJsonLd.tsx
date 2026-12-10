const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://alfirdaus.com.ng/#website",

  url: "https://alfirdaus.com.ng",
  name: "Alfirdaus Technologies",
  description: "Premium software and digital experiences, built in Nigeria.",

  publisher: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },

  inLanguage: "en-NG",
};

export default function WebsiteJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(website).replace(/</g, "\\u003c"),
      }}
    />
  );
}