import Image from "next/image";
import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
};

type FooterColumnProps = {
  title: string;
  links: FooterLink[];
};

const companyLinks: FooterLink[] = [
  {
    label: "About",
    href: "/#about",
  },
  {
    label: "Services",
    href: "/#services",
  },
  {
    label: "Portfolio",
    href: "/#portfolio",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

const serviceLinks: FooterLink[] = [
  {
    label: "Business Strategy",
    href: "/#services",
  },
  {
    label: "Product Manufacturing",
    href: "/#services",
  },
  {
    label: "Web Development",
    href: "/#services",
  },
  {
    label: "App development",
    href: "/#services",
  },
  {
    label: "SOftware Development",
    href: "/#services",
  },
  {
    label: "Branding",
    href: "/#services",
  },
  {
    label: "Digital Marketing",
    href: "/#services",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {/* Company Information */}
        <div>
          <Link
            href="/"
            aria-label="Go to homepage"
            className="relative block h-12 w-24"
          >
            <Image
              src="/images/ON.png"
              alt="ON Corporation logo"
              fill
              sizes="96px"
              className="object-contain object-left"
            />
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/45">
            Helping businesses grow through strategy, branding, technology,
            and digital innovation.
          </p>
        </div>

        {/* Company Links */}
        <FooterColumn title="Company" links={companyLinks} />

        {/* Service Links */}
        <FooterColumn title="Services" links={serviceLinks} />

        {/* Contact Information */}
        <div>
          <h3 className="font-semibold">Contact</h3>

          <div className="mt-5 space-y-3 text-sm text-white/45">
            <a
              href="mailto:management@oncorp.us"
              className="block break-all transition hover:text-yellow-400"
            >
              management@oncorporations.us
            </a>

            <a
              href="tel:+12134444556"
              className="block transition hover:text-yellow-400"
            >
              +1 (213) 444-4556
            </a>

            <p>Los Angeles, CA</p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-6 text-xs text-white/35 sm:flex-row sm:items-center lg:px-10">
          <p>© 2026 ON Corporation. All rights reserved.</p>

          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="transition hover:text-yellow-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition hover:text-yellow-400"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>

      <ul className="mt-5 space-y-3 text-sm text-white/45">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="transition hover:text-yellow-400"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}