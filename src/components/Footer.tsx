import { Link } from "react-router-dom";
import { ExternalLink, Mail, MapPin } from "lucide-react";
import { BUSINESS, FOOTER_LINKS } from "../data/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#201C1A] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Column */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              aria-label={`${BUSINESS.name} Home`}
              className="inline-flex items-center gap-3.5 group"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] p-2 shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src={BUSINESS.logoSrc}
                  alt={BUSINESS.logoAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-serif text-[22px] font-semibold leading-tight tracking-tight text-[#FAF8F5]">
                  {BUSINESS.name}
                </p>
                <p className="mt-0.5 text-[12.5px] tracking-wide text-[#C9A465]">
                  Santa Ana, California
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#CFC8BE]">
              Gentle eyebrow threading, facial threading, brow tinting, and botanical henna at{" "}
              {BUSINESS.shoppingCenter}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h3 className="font-sans text-[13px] font-semibold tracking-wider text-[#C9A465]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#E6DFD6]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-[32px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Services */}
          <div className="min-w-0">
            <h3 className="font-sans text-[13px] font-semibold tracking-wider text-[#C9A465]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#E6DFD6]">
              {[
                { label: "Eyebrow Threading", href: "/services" },
                { label: "Facial Threading", href: "/services" },
                { label: "Eyebrow Tinting", href: "/services" },
                { label: "Botanical Henna", href: "/services" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="inline-flex min-h-[32px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="min-w-0">
            <h3 className="font-sans text-[13px] font-semibold tracking-wider text-[#C9A465]">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-4 text-[14px] text-[#E6DFD6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A465]" strokeWidth={1.6} />
                <div className="min-w-0">
                  <p>{BUSINESS.streetAddress}</p>
                  <p>{BUSINESS.cityStateZip}</p>
                  <a
                    href={BUSINESS.shoppingCenterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#C9A465] transition-colors hover:text-[#FAF8F5]"
                  >
                    <span className="break-words">{BUSINESS.shoppingCenter}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A465]" strokeWidth={1.6} />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#FAF8F5]/12 pt-8 text-[13px] text-[#B8AFA4] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {BUSINESS.name}. All rights reserved.</p>
          <p>{BUSINESS.shoppingCenter} &middot; Santa Ana, CA</p>
        </div>
      </div>
    </footer>
  );
}
