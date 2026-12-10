import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: { absolute: "School Management System Nigeria | Alfirdaus SMS" },
  description:
    "A school management system with hostel, attendance, results and Tahfeez, built around your school. One-time payment, no subscription.",
  alternates: { canonical: "/products/sms" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Alfirdaus SMS | One-Time Payment School Management System",
    description:
      "Hostel management, staff and student attendance, results, fees and Tahfeez in one system built around your school. No subscription. The software is yours.",
    url: "/products/sms",
  },
};

type Module = { title: string; text: string; points: string[] };

const boarding: Module = {
  title: "Boarding and hostel management",
  text: "Run your hostels with the same care you give your classrooms. Every boarder, room and movement recorded in one place.",
  points: [
    "Boarder profiles and boarding records",
    "Hostel, room and bed allocation",
    "Hostel attendance and roll call",
    "Exeat, leave and visitor records",
    "Welfare, health and discipline notes",
    "Instant notices to parents about their child",
    "Hostel reports for the administration",
  ],
};

const modules: Module[] = [
  {
    title: "Staff management and attendance",
    text: "Know who is present, who is teaching what, and keep every staff record in order.",
    points: [
      "Staff records and profiles",
      "Daily staff attendance",
      "Teacher and class assignments",
      "Staff attendance reports",
    ],
  },
  {
    title: "Student records and attendance",
    text: "Every student's information and attendance in one reliable record.",
    points: [
      "Complete student records",
      "Class and subject attendance",
      "Class lists and records",
      "Attendance summaries for teachers and admins",
    ],
  },
  {
    title: "Results and reporting",
    text: "From score entry to finished report cards, without the spreadsheets.",
    points: [
      "Score entry by teachers",
      "Result computation",
      "Printable report cards",
      "Performance tracking over time",
    ],
  },
  {
    title: "Parent connection",
    text: "Keep families informed and involved without phone calls and paper notes.",
    points: [
      "Parent access to their child's information",
      "Notifications and school announcements",
      "Results and attendance visibility",
    ],
  },
  {
    title: "Tahfeez and Hifz",
    text: "Memorisation, revision and class progress, built on our standalone Hifz system.",
    points: [
      "Memorisation and Murajaah tracking",
      "Class-level progress",
      "Students who need attention",
    ],
  },
  {
    title: "JAMB practice",
    text: "Examination practice for students preparing for JAMB.",
    points: [
      "Examination simulation",
      "Practice questions",
      "Performance tracking and weak-area identification",
    ],
  },
  {
    title: "Fees",
    text: "Record and monitor school fees from the same system.",
    points: ["Fee records per student", "Payment tracking", "Fee reports"],
  },
  {
    title: "Admissions and recruitment",
    text: "Bring new students and new staff through one organised process.",
    points: [
      "Online admissions",
      "Job postings and recruitment",
      "Applications in front of your administrators",
    ],
  },
  {
    title: "Administration and access control",
    text: "One dashboard for the people who run the school, with the right access for everyone else.",
    points: [
      "Administrative dashboard",
      "Separate access for teachers, students, parents, boarders and staff",
      "Mobile-friendly for phones and tablets",
    ],
  },
];

const peace = [
  {
    title: "The software is yours",
    text: "This is not a service you rent and lose. We build your system and it belongs to your school.",
  },
  {
    title: "Pay once, not every month",
    text: "One-time payment for the build. No subscription for the software itself, so there is no bill that grows as your school does.",
  },
  {
    title: "Built around your structure",
    text: "Your houses, hostels, classes, arms and sections are set up the way you already run them, not forced into a template.",
  },
];

const faqs = [
  {
    q: "Is Alfirdaus SMS a subscription?",
    a: "No. Alfirdaus SMS is a one-time payment for the build of your system. There is no subscription for the software itself. Hosting, your domain name and any ongoing support or updates are agreed with you clearly before work starts.",
  },
  {
    q: "Does the system include hostel management?",
    a: "Yes. Boarding and hostel management is part of Alfirdaus SMS, including boarder records, room allocation, hostel attendance and parent notices. We agree the exact features with you for your school.",
  },
  {
    q: "Can it follow the structure of our school?",
    a: "Yes. Each system is built specifically for the school, so your classes, sections, hostels and processes are set up the way you already work.",
  },
  {
    q: "Who owns the software?",
    a: "Your school does. Ownership is written into your agreement so there is no uncertainty about it.",
  },
  {
    q: "Can we start with only some modules?",
    a: "Yes. Choose the modules you need today, such as boarding, attendance or results, and extend the system as the school grows.",
  },
];

function ModuleCard({
  m,
  wide = false,
  delay = 0,
}: {
  m: Module;
  wide?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className={`rounded-2xl border border-white/[0.08] bg-ink-soft p-6 sm:p-7 ${
        wide ? "lg:col-span-3" : ""
      }`}
    >
      <div className={wide ? "grid gap-8 lg:grid-cols-[1fr_1.1fr]" : ""}>
        <div>
          <h3 className="text-lg font-semibold text-ivory sm:text-xl">{m.title}</h3>
          <p className="text-pretty mt-2 text-sm leading-6 text-muted">{m.text}</p>
        </div>
        <ul className={`${wide ? "" : "mt-5"} grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}>
          {m.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-sm leading-6 text-ivory/85">
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function SmsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Alfirdaus SMS",
      applicationCategory: "EducationalApplication",
      description:
        "A school management system built specifically for each school, covering boarding and hostel management, attendance, results, fees, Tahfeez and JAMB practice. One-time payment.",
      url: "https://alfirdaus.com.ng/products/sms",
      publisher: { "@id": "https://alfirdaus.com.ng/#organization" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden border-b border-white/[0.08] pt-36 pb-20 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 60% at 80% 0%, var(--gold-glow), transparent 70%), radial-gradient(50% 60% at 0% 100%, var(--emerald-glow), transparent 70%)",
          }}
        />
        <div className="site-container rise-group relative">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Flagship product</p>
            <span className="rounded-full border border-gold/40 px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
              Launching soon
            </span>
          </div>
          <h1 className="text-balance mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[1.02] tracking-[-0.05em] text-ivory">
            Everything your school needs.{" "}
            <span className="gold-text">One system. Yours.</span>
          </h1>
          <p className="text-pretty mt-7 max-w-2xl text-base font-light leading-8 text-white/75 sm:text-lg">
            Alfirdaus SMS covers boarding and hostels, staff and student
            attendance, results, fees, Tahfeez and JAMB practice, built around
            the structure of your school.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory">
            {["One-time payment", "No subscription", "The software is yours"].map((c) => (
              <li key={c} className="rounded-full border border-white/20 px-4 py-2">
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact?interest=sms"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-7 text-[0.78rem] font-semibold text-black transition-all duration-200 hover:shadow-[0_10px_40px_rgba(201,160,61,0.18)]"
            >
              Reserve a place for your school
            </Link>
            <Link
              href="/products/hifz"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.78rem] font-medium text-ivory transition-colors hover:border-white/30 hover:bg-white/[0.07]"
            >
              Tahfeez-only school? See Hifz
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.08] section-space">
        <div className="site-container">
          <p className="eyebrow">Everything in one place</p>
          <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
            The modules your school can run on.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
            Every school is different, so we agree the exact modules and
            features with you before we build.
          </p>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ModuleCard m={boarding} wide />
            {modules.map((m, i) => (
              <ModuleCard key={m.title} m={m} delay={(i % 3) * 80} />
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-white/[0.08] bg-ink-soft section-space">
        <div className="site-container">
          <p className="eyebrow">Peace of mind</p>
          <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
            Your school deserves to know the software is its own.
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {peace.map((r) => (
              <li key={r.title}>
                <h3 className="text-xl font-light text-ivory">{r.title}</h3>
                <p className="text-pretty mt-3 text-sm leading-7 text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-2xl text-xs leading-6 text-muted">
            The one-time payment covers the build of your system. Hosting, your
            domain name and any ongoing support or updates are agreed with you
            clearly before work starts.
          </p>
        </div>
      </section>

      <section className="border-b border-white/[0.08] section-space">
        <div className="site-container">
          <p className="eyebrow">Questions</p>
          <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
            What schools ask us first.
          </h2>
          <dl className="mt-10 max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-base font-semibold text-ivory">{f.q}</dt>
                <dd className="text-pretty mt-2 text-sm leading-7 text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="text-balance max-w-xl text-2xl font-light text-ivory sm:text-3xl">
            Be among the first schools on Alfirdaus SMS.
          </h2>
          <Link
            href="/contact?interest=sms"
            className="rounded-full border border-gold/50 bg-gold/[0.08] px-7 py-3 text-sm font-semibold text-gold-light transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16]"
          >
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
