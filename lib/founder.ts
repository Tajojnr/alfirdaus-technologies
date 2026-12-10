export const SITE_URL = "https://alfirdaus.com.ng";
export const PORTFOLIO_URL = "https://tajo-portfolio.vercel.app/";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/muhammad-jauwad-tajuddeen-b469762b6";

export const FOUNDER_NAME = "Muhammad Jauwad Tajuddeen";
export const FOUNDER_TITLE = "Founder & Lead Software Developer";
export const FOUNDER_ID = `${SITE_URL}/#founder`;

/**
 * Person entity for the founder. Shared by the home page, the story page and
 * the dedicated /founder profile so every page describes him identically.
 */
export const founderPerson = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER_NAME,
  alternateName: ["Jauwad Tajuddeen"],
  jobTitle: FOUNDER_TITLE,
  description:
    "Nigerian software developer and entrepreneur, founder of Alfirdaus Technologies Limited, which builds school management systems, Hifz software and premium websites.",
  url: `${SITE_URL}/founder`,
  image: `${SITE_URL}/founder/jauwad.jpg`,
  nationality: { "@type": "Country", name: "Nigeria" },
  homeLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abuja",
      addressRegion: "FCT",
      addressCountry: "NG",
    },
  },
  worksFor: { "@id": `${SITE_URL}/#organization` },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "El-Kanemi College of Islamic Theology",
  },
  knowsAbout: [
    "Software development",
    "Web development",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "School management systems",
  ],
  sameAs: [LINKEDIN_URL, PORTFOLIO_URL],
};

export const founderPersonLd = {
  "@context": "https://schema.org",
  ...founderPerson,
};
