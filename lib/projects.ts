export type ProjectGroup = "luxury-3d" | "stores" | "education" | "professional";
export type ProjectStatus = "live" | "demo";

export type Project = {
  slug: string;
  name: string;
  group: ProjectGroup;
  /** Short line shown on cards */
  short: string;
  /** Longer description shown on the case-study page */
  summary: string;
  /** Only list capabilities that are documented for the project */
  capabilities: string[];
  status: ProjectStatus;
  url: string;
  /** true once /public/work/<slug>.mp4 exists */
  video: boolean;
  /** Only true where the 3D experience is documented */
  is3d?: boolean;
  /** Only true where an AI assistant is documented */
  ai?: boolean;
  featured?: boolean;
  /** Extra links shown on the case-study page */
  links?: { label: string; url: string }[];
};

export const GROUPS: { id: ProjectGroup; label: string }[] = [
  { id: "luxury-3d", label: "Luxury & 3D" },
  { id: "stores", label: "Stores & Dealerships" },
  { id: "education", label: "Education" },
  { id: "professional", label: "Professional & Systems" },
];

export const projects: Project[] = [
  // ───────── Luxury & 3D ─────────
  {
    slug: "md-cars",
    name: "MD Cars",
    group: "luxury-3d",
    short: "A cinematic 3D car dealership with an AI sales assistant.",
    summary:
      "An immersive, interactive 3D dealership platform. Customers explore available vehicles, while the dealership manages its online inventory and daily operations from a dedicated dashboard.",
    capabilities: [
      "Immersive 3D website experience",
      "Vehicle listings and product information",
      "Administrative dashboard for managing vehicles and inventory",
      "Interactive AI sales assistant",
      "AI vehicle recommendations based on requirements and budget",
      "Conversational customer support and purchasing guidance",
    ],
    status: "live",
    url: "https://mdcars-three.vercel.app",
    video: true,
    is3d: true,
    ai: true,
    featured: true,
  },
  {
    slug: "emkvy",
    name: "EMKVY",
    group: "luxury-3d",
    short: "A 3D interactive experience for a luxury watch brand.",
    summary:
      "A premium 3D interactive website for a luxury watch brand, focused on sophisticated visual presentation, brand identity and premium product showcasing.",
    capabilities: [
      "Premium 3D interactive experience",
      "Luxury brand presentation",
      "Product showcasing",
    ],
    status: "live",
    url: "https://emkvy.vercel.app",
    video: true,
    is3d: true,
    featured: true,
  },
  {
    slug: "sarkin-agogo",
    name: "Sarkin Agogo",
    group: "luxury-3d",
    short: "A VIP luxury watch brand with its own auction section.",
    summary:
      "A luxury watch brand website designed to establish a premium digital identity and showcase exclusive timepieces.",
    capabilities: [
      "Luxury brand presentation",
      "Interactive website experience",
      "Dedicated auction section",
      "VIP-oriented brand positioning",
      "Watch product showcasing",
    ],
    status: "live",
    url: "https://sarkinagogo.vercel.app",
    video: true,
    featured: true,
  },
  {
    slug: "london-watchmaker",
    name: "The London Watchmaker",
    group: "luxury-3d",
    short: "A 3D site with bookings for a London watchmaking business.",
    summary:
      "A premium 3D interactive website for a watchmaking and repair business in London.",
    capabilities: [
      "Immersive luxury website experience",
      "Watchmaking service presentation",
      "Booking and reservation system",
      "Business location information",
      "Customer reviews",
    ],
    status: "live",
    url: "https://thelondonwatchmaker.vercel.app",
    video: true,
    is3d: true,
    featured: true,
  },
  {
    slug: "dahir-media",
    name: "Dahir Media",
    group: "luxury-3d",
    short: "An interactive 3D portfolio for a photography brand.",
    summary:
      "A premium interactive 3D portfolio website for a photography brand, built around visual storytelling.",
    capabilities: [
      "Immersive 3D website experience",
      "Interactive owner avatar",
      "Photography brand presentation",
      "Booking system",
      "Premium visual storytelling",
    ],
    status: "live",
    url: "https://dahirmedia.vercel.app",
    video: true,
    is3d: true,
  },
  {
    slug: "edival",
    name: "Edival",
    group: "luxury-3d",
    short: "A luxury website for an architectural studio.",
    summary:
      "A sophisticated website for an architectural studio, with an emphasis on premium presentation, responsiveness, speed and a luxury visual identity.",
    capabilities: [
      "Premium architectural brand presentation",
      "Responsive, fast experience",
      "Luxury visual identity",
    ],
    status: "live",
    url: "https://edival.vercel.app",
    video: true,
    is3d: true,
  },
  {
    slug: "janzem",
    name: "Janzem",
    group: "luxury-3d",
    short: "A luxury real estate platform with listings and bookings.",
    summary:
      "A premium digital platform for a luxury real estate brand. It showcases and manages property and land listings while supporting prospective client engagement.",
    capabilities: [
      "Premium real estate website",
      "Property listings",
      "Land and plot listings",
      "Property presentation",
      "Session booking management",
      "Luxury brand experience",
    ],
    status: "live",
    url: "https://janzem.vercel.app",
    video: true,
  },

  // ───────── Stores & Dealerships ─────────
  {
    slug: "as-salafi-gadgets",
    name: "As-Salafi Gadgets",
    group: "stores",
    short: "A laptop store with an AI assistant and admin dashboard.",
    summary:
      "A complete e-commerce platform for a laptop and technology retailer in Kaduna, Nigeria, combining online shopping, intelligent customer assistance and business administration in one system.",
    capabilities: [
      "Premium online electronics storefront",
      "Product catalogue and shopping experience",
      "Interactive AI shopping assistant",
      "AI-powered product recommendations",
      "Interactive AI avatar representing the business owner",
      "Administrative dashboard with an integrated AI assistant",
      "Centralised management of the online store",
    ],
    status: "live",
    url: "https://www.assalafigadgets.shop",
    video: true,
    ai: true,
    featured: true,
  },
  {
    slug: "big-time-store",
    name: "Big Time Store",
    group: "stores",
    short: "A marketplace-style store for electronics and rare products.",
    summary:
      "An online retail storefront for a business selling different categories of electronics and rare products, in the style of a large online marketplace.",
    capabilities: ["Online storefront", "Wide product selection", "Marketplace-style browsing"],
    status: "live",
    url: "https://www.bigtimestore.shop",
    video: true,
  },
  {
    slug: "hysadtech",
    name: "HysadTech",
    group: "stores",
    short: "A professional site for a phone and laptop importer.",
    summary:
      "A business website for an electronics importation brand specialising in phones, laptops and other technology products.",
    capabilities: ["Professional online presence", "Product showcase"],
    status: "live",
    url: "https://hysadtech.vercel.app",
    video: true,
  },
  {
    slug: "mmzakeer",
    name: "MMZakeer",
    group: "stores",
    short: "A premium landing page for a laptop vendor.",
    summary:
      "A premium landing page for a laptop vendor, presenting competitive laptop deals and offers.",
    capabilities: ["Digital storefront", "Product and offer presentation"],
    status: "live",
    url: "https://mmzakeer.vercel.app",
    video: true,
  },
  {
    slug: "fulany",
    name: "Fulany",
    group: "stores",
    short: "A haircare brand serving customers nationwide.",
    summary:
      "A digital platform for a haircare brand, establishing its online presence and supporting product presentation and nationwide delivery.",
    capabilities: ["Brand presence online", "Product presentation", "Nationwide delivery positioning"],
    status: "live",
    url: "https://www.fulany.ng",
    video: false,
  },
  {
    slug: "khalinex",
    name: "KhalineX",
    group: "stores",
    short: "Importation, group orders and an importation academy.",
    summary:
      "A digital business platform for an importation and logistics company connecting customers with products sourced internationally.",
    capabilities: [
      "Product showcasing",
      "Group-order services",
      "Custom importation orders",
      "Importation education and academy",
      "Business information and customer engagement",
    ],
    status: "live",
    url: "https://khalinex.vercel.app",
    video: true,
  },
  {
    slug: "bazma-import",
    name: "Bazma Import",
    group: "stores",
    short: "A China-to-Nigeria importation business with order tracking.",
    summary:
      "A website for a China-to-Nigeria importation business, presenting its services and supporting custom ordering and order-tracking workflows.",
    capabilities: ["Service presentation", "Custom ordering", "Order-tracking workflows"],
    status: "live",
    url: "https://bazmaimport.vercel.app",
    video: true,
  },
  {
    slug: "bluetech",
    name: "BlueTech",
    group: "stores",
    short: "A gaming PC configurator with a live price calculator.",
    summary:
      "An interactive website for a PC setup and gaming hardware brand, where customers configure a setup and order directly.",
    capabilities: [
      "Custom gaming PC setup configuration",
      "Interactive setup calculator",
      "Product selection",
      "Price calculation",
      "Direct ordering experience",
    ],
    status: "live",
    url: "https://bluetech-beryl.vercel.app",
    video: true,
  },
  {
    slug: "makudawa",
    name: "Makudawa",
    group: "stores",
    short: "A showcase site for a motorcycle dealership.",
    summary:
      "A product-showcase and dealership website that gives a motorcycle dealership a digital presence and presents its offerings to customers.",
    capabilities: ["Digital showroom", "Motorcycle showcase"],
    status: "live",
    url: "https://makudawa.vercel.app",
    video: true,
  },
  {
    slug: "jarumi",
    name: "Jarumi",
    group: "stores",
    short: "A catalogue for motorcycles, tricycles and cars.",
    summary:
      "A vehicle dealership website showcasing motorcycles, tricycles and cars as a digital catalogue customers can explore.",
    capabilities: ["Digital vehicle catalogue", "Motorcycles, tricycles and cars"],
    status: "live",
    url: "https://jarumi.vercel.app",
    video: true,
  },

  // ───────── Education ─────────
  {
    slug: "aj-academy",
    name: "AJ Academy",
    group: "education",
    short: "English and Hausa courses with an AI avatar of the owner.",
    summary:
      "An online learning platform that teaches English and Hausa through structured courses and interactive learning, with a centralised administrative dashboard.",
    capabilities: [
      "Online courses",
      "Interactive educational games",
      "AI assistant represented through the owner's avatar",
      "Student management",
      "Fee management",
      "Administrative dashboard",
    ],
    status: "live",
    url: "https://ajacademy.vercel.app",
    video: true,
    ai: true,
  },
  {
    slug: "norvara",
    name: "Norvara",
    group: "education",
    short: "A mentorship and learning platform with student dashboards.",
    summary:
      "An educational and mentorship platform for an entrepreneur and mentor who teaches practical approaches to building income and online businesses. It serves as the official website and management system.",
    capabilities: [
      "Course and programme presentation",
      "Student dashboard",
      "Access to personal learning blueprints",
      "Administrative dashboard",
      "Student management",
      "Learning resource management",
    ],
    status: "live",
    url: "https://www.norvara.com.ng",
    video: true,
  },
  {
    slug: "al-ihsan-school",
    name: "Al-Ihsan International School",
    group: "education",
    short: "A school site with online admissions and recruitment.",
    summary:
      "A school website for Al-Ihsan International School, Maiduguri.",
    capabilities: [
      "Institutional website",
      "Online admissions system",
      "Job posting and recruitment system",
      "School information and public communication",
    ],
    status: "live",
    url: "https://www.alihsanschoolmaiduguri.com.ng",
    video: true,
  },
  {
    slug: "el-kanemi-college",
    name: "El-Kanemi College of Islamic Theology",
    group: "education",
    short: "The official website of an Islamic theology college.",
    summary:
      "The official website of El-Kanemi College of Islamic Theology, providing its institutional online presence and digital information platform.",
    capabilities: ["Institutional website", "Digital information platform"],
    status: "live",
    url: "https://www.elka.com.ng",
    video: true,
  },
  {
    slug: "heritage-university",
    name: "Heritage University",
    group: "education",
    short: "A sample university website and management system.",
    summary:
      "A demonstration project: a sample university website and management system built to show institutional digital solutions, university presentation and administrative functionality.",
    capabilities: [
      "University website",
      "Administrative functionality",
      "Institutional presentation",
    ],
    status: "demo",
    url: "https://heritage-university-gold.vercel.app",
    video: false,
  },

  // ───────── Professional & Systems ─────────
  {
    slug: "prof-maifata",
    name: "Prof. Maifata",
    group: "professional",
    short: "An academic portfolio for an Associate Professor.",
    summary:
      "A professional academic portfolio presenting the achievements, professional background, research interests and institutional contributions of Associate Professor Nurudeen Mu'azu Maifata.",
    capabilities: [
      "Academic achievements",
      "Professional background",
      "Research interests",
      "Institutional contributions",
    ],
    status: "live",
    url: "https://prof-portfolio-red.vercel.app",
    video: true,
  },
  {
    slug: "elbulaturee",
    name: "Elbulaturee",
    group: "professional",
    short: "A personal-brand portfolio for Aminullah Muhammad Sani.",
    summary:
      "A professional portfolio giving Aminullah Muhammad Sani a dedicated digital platform to present his personal and professional identity.",
    capabilities: ["Personal branding", "Professional portfolio"],
    status: "live",
    url: "https://elbulaturee-site.vercel.app",
    video: true,
  },
  {
    slug: "debt-freedom",
    name: "Debt Freedom",
    group: "professional",
    short: "Personalised credit-card repayment planning for UK residents.",
    summary:
      "A digital platform that helps UK residents build personalised strategies for paying off credit card debt and improving their financial position.",
    capabilities: [
      "Personalised debt repayment planning",
      "Structured repayment guidance",
      "Email-based waitlist",
      "Automated PDF resource distribution",
      "Batch-based waitlist fulfilment",
    ],
    status: "live",
    url: "https://debtfreedom-ohxh.vercel.app",
    video: false,
  },
  {
    slug: "ruwasa-connect",
    name: "RUWASA Connect",
    group: "professional",
    short: "A demo workspace for water-service reporting and response.",
    summary:
      "An illustrative operations workspace designed around water-service reporting and response coordination across Jere, Konduga and Mafa Local Government Areas. This is a demonstration scenario, not a deployed government system.",
    capabilities: [
      "Community issue reporting",
      "Field response coordination",
      "Service coverage visibility",
      "Operational tracking",
      "Centralised reporting workspace",
    ],
    status: "demo",
    url: "https://ruwasa-connect.vercel.app",
    video: false,
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const groupLabel = (id: ProjectGroup) =>
  GROUPS.find((g) => g.id === id)?.label ?? "";

export const liveCount = projects.filter((p) => p.status === "live").length;
