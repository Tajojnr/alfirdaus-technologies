import Image from "next/image";
import Link from "next/link";

const solutions = [
  { label: "Alfirdaus SMS", href: "/products/sms" },
  { label: "Hifz Management", href: "/products/hifz" },
  { label: "Flagship Websites", href: "/solutions/flagship-websites" },
  { label: "Islamic School Websites", href: "/solutions/school-websites" },
  { label: "EduHire Nigeria (coming soon)", href: "/products/eduhire" },
  { label: "JAMB Forge", href: "/products/jamb-forge" },
  { label: "Custom Software", href: "/solutions/custom-software" },
  { label: "Scholar Websites", href: "/solutions/scholar-websites" },
];

const company = [
  { label: "Our Story", href: "/our-story" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8h2.8l.42-3.2H13.5V7.75c0-.93.26-1.56 1.6-1.56h1.7V3.33c-.3-.04-1.3-.13-2.48-.13-2.46 0-4.15 1.5-4.15 4.27V9.8H7.4V13h2.77v8h3.33Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.58 7.19a2.83 2.83 0 0 0-1.99-2C17.84 4.7 12 4.7 12 4.7s-5.84 0-7.59.49a2.83 2.83 0 0 0-1.99 2A29.4 29.4 0 0 0 1.93 12c0 1.61.16 3.22.49 4.81a2.83 2.83 0 0 0 1.99 2C6.16 19.3 12 19.3 12 19.3s5.84 0 7.59-.49a2.83 2.83 0 0 0 1.99-2c.33-1.59.49-3.2.49-4.81s-.16-3.22-.49-4.81ZM10 15.15v-6.3L15.45 12 10 15.15Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14.4 3h3.05a5.1 5.1 0 0 0 3.05 3.05V9.1a8.03 8.03 0 0 1-3.05-.62v6.17a6.15 6.15 0 1 1-5.3-6.1v3.1a3.1 3.1 0 1 0 2.25 3V3Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2a9.84 9.84 0 0 0-8.5 14.78L2 22l5.38-1.49A9.98 9.98 0 1 0 12.04 2Zm0 17.95a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.19.89.85-3.11-.2-.32a8 8 0 1 1 6.97 3.85Zm4.43-6.05c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2a7.28 7.28 0 0 1-1.34-1.67c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/elkanemicollage",
    icon: FacebookIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Alfirdaus-o5t",
    icon: YouTubeIcon,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@al_firdaustechnologies",
    icon: TikTokIcon,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2348142962299",
    icon: WhatsAppIcon,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060907]">
      <div className="site-container">
        <div className="grid gap-14 py-16 md:py-20 lg:grid-cols-[1.3fr_0.8fr_0.8fr]">
          {/* Brand */}
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Alfirdaus Technologies home"
            >
              <Image
                src="/brand/alfirdaus-mark.png"
                alt=""
                width={44}
                height={44}
                className="size-11 object-contain"
              />

              <span className="flex flex-col">
                <span className="text-base font-medium tracking-[-0.025em] text-ivory">
                  Alfirdaus
                </span>

                <span className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.2em] text-gold">
                  Technologies
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm font-light leading-7 text-white/65">
              Practical technology built around the real needs of Islamic
              schools, educators, students, and scholars.
            </p>

            <p className="mt-7 text-[0.64rem] font-medium uppercase tracking-[0.14em] text-white/55">
              Premium software and digital experiences, built in Nigeria.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-gold">
              Solutions
            </p>

            <nav
              className="mt-6 flex flex-col gap-3"
              aria-label="Footer solutions"
            >
              {solutions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[0.78rem] font-light text-white/65 transition-colors hover:text-ivory"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-gold">
              Company
            </p>

            <nav
              className="mt-6 flex flex-col gap-3"
              aria-label="Footer company"
            >
              {company.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[0.78rem] font-light text-white/65 transition-colors hover:text-ivory"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <p className="mt-9 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-white/55">
              Follow Alfirdaus
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              {social.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Alfirdaus Technologies on ${item.label}`}
                    title={item.label}
                    className="group flex size-10 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.05] text-gold transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/[0.1] hover:text-gold-light hover:shadow-[0_8px_24px_rgba(201,160,61,0.08)]"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Corporate line */}
        <div className="border-t border-white/[0.08] py-7">
          <div className="flex flex-col gap-5 text-[0.65rem] leading-5 text-white/60 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p>
                © {new Date().getFullYear()} Alfirdaus Technologies Limited.
                All rights reserved.
              </p>

              <p className="mt-1">
                Registered in Nigeria · RC 9831820
              </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link
                href="/privacy"
                className="transition-colors hover:text-ivory"
              >
                Privacy
              </Link>

              <Link
                href="/terms"
                className="transition-colors hover:text-ivory"
              >
                Terms
              </Link>

              <Link
                href="/contact"
                className="transition-colors hover:text-ivory"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}