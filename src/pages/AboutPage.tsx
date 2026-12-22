import { Link } from "react-router-dom";
import { ArrowRight, Camera, ExternalLink, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";
import {
  BUSINESS,
  SPECIALISTS_PLACEHOLDERS,
  STUDIO_VALUES,
  WHY_THREADING_POINTS,
  type ValueItem,
} from "../data/business";
import { Breadcrumb } from "../components/Breadcrumb";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, StaggerContainer, StaggerItem } from "../components/MotionPrimitives";

const VALUE_ICON_MAP: Record<ValueItem["icon"], typeof ShieldCheck> = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  heart: Heart,
  users: Users,
};

export function AboutPage() {
  return (
    <PageTransition>
      <PageMeta
        title="About Us – Zen Threading Inc. | Santa Ana, CA"
        description="Learn the story, philosophy, and gentle cotton threading approach behind Zen Threading Inc. at Bristol Warner Marketplace in Santa Ana, California."
      />

      {/* Calm Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#E5DED3] bg-[#FAF8F5] zen-surface-glow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeIn className="min-w-0 lg:col-span-7">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Our Story &amp; Philosophy
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.15rem,5.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-[#2C2623]">
                Quiet Craftsmanship for{" "}
                <span className="italic font-normal text-[#0F5C59]">Natural Beauty</span>
              </h1>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.75] text-[#5E5650] sm:text-[17px]">
                At {BUSINESS.name}, we believe personal care should feel peaceful rather than
                rushed. Situated inside{" "}
                <a
                  href={BUSINESS.shoppingCenterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#2C2623] underline decoration-[#9B6B2E]/50 underline-offset-4 transition-colors hover:text-[#0F5C59]"
                >
                  <span>{BUSINESS.shoppingCenter}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                </a>{" "}
                in Santa Ana, our studio pairs time-honored threading precision with warm,
                unhurried hospitality.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="min-w-0 lg:col-span-5">
              <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-[#E5DED3] bg-white p-6 text-center sm:rounded-[2rem] sm:p-8 lg:p-10">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#FAF8F5] p-4 ring-1 ring-[#E5DED3]/80 sm:h-40 sm:w-40 sm:p-5">
                  <img
                    src={BUSINESS.logoSrc}
                    alt={BUSINESS.logoAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <p className="mt-5 font-serif text-[22px] font-medium text-[#2C2623] sm:mt-6">
                  {BUSINESS.name}
                </p>
                <p className="mt-1 text-[13px] text-[#7A7168]">
                  {BUSINESS.streetAddress} &middot; {BUSINESS.cityStateZip}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Threading? Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="min-w-0 lg:col-span-5">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Why Threading?
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-[1.12] text-[#2C2623]">
                Gentle, Chemical-Free Precision Hair Removal
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5E5650]">
                Threading has been trusted for generations because of its simplicity: a single
                twisted cotton thread glides lightly along the skin, removing hair from the root
                without waxes, heat, or synthetic chemicals.
              </p>
              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#0F5C59] underline decoration-[#0F5C59]/35 underline-offset-4 transition-colors hover:decoration-[#0F5C59]"
                >
                  <span>Explore all 9 studio services</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_THREADING_POINTS.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="h-full min-w-0 rounded-2xl border border-[#E5DED3] bg-[#FAF8F5] p-5 sm:p-6">
                    <span className="text-[12px] font-medium tabular-nums tracking-wider text-[#9B6B2E]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2.5 font-serif text-[21px] sm:text-[22px] font-semibold leading-snug text-[#2C2623]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5E5650]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Our Values / Approach Grid */}
      <section className="bg-[#F2EEE7] py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-xl">
            <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
              Our Values
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-[1.12] text-[#2C2623]">
              How We Care for Every Guest
            </h2>
          </FadeIn>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {STUDIO_VALUES.map((value) => {
              const Icon = VALUE_ICON_MAP[value.icon];
              return (
                <StaggerItem key={value.id}>
                  <div className="flex h-full min-w-0 flex-col rounded-2xl border border-[#DDD5C8] bg-white p-5 sm:p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6EFEF] text-[#0F5C59]">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-5 font-serif text-[22px] sm:text-[23px] font-semibold text-[#2C2623]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5E5650]">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Meet Our Specialists & Studio Interior Placeholders */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Inside the Studio
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-[1.12] text-[#2C2623]">
                Meet Our Specialists
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5E5650]">
                Portraits of our brow artists and calm interior spaces will be featured here soon.
              </p>
            </div>
            <p className="text-[13px] text-[#7A7168]">Photography updating soon</p>
          </FadeIn>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALISTS_PLACEHOLDERS.map((person) => (
              <StaggerItem key={person.id}>
                <div className="overflow-hidden rounded-2xl border border-[#E5DED3] bg-white">
                  <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F2EEE7]/75 p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DDD5C8] bg-white text-[#9B6B2E]">
                      <Camera className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <p className="mt-3 text-[12px] tracking-[0.08em] text-[#7A7168]">
                      Portrait Coming Soon
                    </p>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif text-[22px] sm:text-[23px] font-semibold text-[#2C2623]">
                      {person.role}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#5E5650]">{person.note}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Studio Interior Frame */}
          <FadeIn className="mt-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                {
                  title: "Calm Threading Lounge",
                  description: "Studio interior photography coming soon — sunlit, serene seating inside Bristol Warner Marketplace.",
                },
                {
                  title: "Henna & Tinting Corner",
                  description: "Dedicated detail station photos coming soon — prepared fresh for every walk-in guest.",
                },
              ].map((space) => (
                <div
                  key={space.title}
                  className="flex flex-col items-start gap-4 rounded-2xl border border-[#E5DED3] bg-white p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F2EEE7] text-[#0F5C59] sm:h-16 sm:w-16">
                    <Camera className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[21px] font-semibold text-[#2C2623]">
                      {space.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#5E5650]">
                      {space.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* CTA Banner */}
          <FadeIn className="mt-12 sm:mt-16">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#0F5C59] p-6 text-[#FAF8F5] sm:rounded-[2rem] sm:p-10 lg:flex-row lg:items-center lg:p-12">
              <div className="max-w-xl min-w-0">
                <p className="text-[13px] tracking-wide text-[#D7E6E4]">Ready for your visit?</p>
                <h2 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-tight">
                  Stop by anytime—walk-ins are always welcome.
                </h2>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 shrink-0">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#FAF8F5] px-6 text-[14px] font-medium text-[#0F5C59] whitespace-nowrap transition-colors hover:bg-[#F2EEE7] sm:w-auto"
                >
                  Explore Services
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#FAF8F5]/35 px-6 text-[14px] font-medium text-[#FAF8F5] whitespace-nowrap transition-colors hover:border-[#FAF8F5] hover:bg-white/10 sm:w-auto"
                >
                  Contact &amp; Directions
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
