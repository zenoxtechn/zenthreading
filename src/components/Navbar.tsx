import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "../data/business";
import { ZEN_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DED3]"
          : "bg-[#FAF8F5]/88 backdrop-blur-sm border-b border-[#E5DED3]/60"
      }`}
    >
      <div className="mx-auto flex h-[68px] sm:h-[72px] max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <Link
          to="/"
          aria-label={`${BUSINESS.name} Home`}
          className="flex min-w-0 items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap rounded-lg py-1 focus-visible:outline-offset-4"
        >
          <img
            src={BUSINESS.logoSrc}
            alt={BUSINESS.logoAlt}
            referrerPolicy="no-referrer"
            className="h-10 w-10 sm:h-12 sm:w-12 object-contain mix-blend-multiply shrink-0"
          />
          <span className="truncate font-serif text-[20px] sm:text-2xl font-semibold tracking-tight text-[#2C2623]">
            {BUSINESS.shortName}
          </span>
        </Link>

        {/* Zone 2: Primary navigation links with animated active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] font-medium text-[#5E5650]"
        >
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? "text-[#0F5C59]" : "hover:text-[#0F5C59]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.35, ease: ZEN_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-[#0F5C59]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#0F5C59] px-5 py-2.5 text-[13px] font-medium text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0B4644]"
          >
            Visit Studio
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED3] bg-white/85 text-[#2C2623] transition-colors hover:border-[#0F5C59]/40 hover:text-[#0F5C59] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer (44px+ touch targets) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            key="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: ZEN_EASE }}
            className="absolute inset-x-0 top-full border-b border-[#E5DED3] bg-[#FAF8F5] px-4 pb-6 pt-2 shadow-[0_18px_36px_-20px_rgba(44,38,35,0.22)] md:hidden sm:px-6"
          >
            <div className="flex flex-col">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[48px] items-center border-b border-[#E5DED3]/70 text-[16px] font-medium transition-colors ${
                  pathname === "/" ? "text-[#0F5C59]" : "text-[#2C2623] hover:text-[#0F5C59]"
                }`}
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => {
                const active = isRouteActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[48px] items-center border-b border-[#E5DED3]/70 text-[16px] font-medium transition-colors ${
                      active ? "text-[#0F5C59]" : "text-[#2C2623] hover:text-[#0F5C59]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0F5C59] px-5 text-[15px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#0B4644]"
              >
                Visit Studio
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
