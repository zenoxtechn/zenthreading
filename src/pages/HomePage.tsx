import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Car, Clock, ExternalLink, Leaf, MapPin, Sparkles } from "lucide-react";
import { BUSINESS, HIGHLIGHTS, SERVICES, type HighlightItem } from "../data/business";
import { BLOG_POSTS } from "../data/blogs";
import { BlogCoverArt } from "../components/BlogCoverArt";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, StaggerContainer, StaggerItem } from "../components/MotionPrimitives";

const ICON_MAP: Record<HighlightItem["icon"], typeof Leaf> = {
  leaf: Leaf,
  clock: Clock,
  car: Car,
  sparkles: Sparkles,
};

export function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);
  const enhancementServices = SERVICES.filter((s) => s.category === "enhancement");
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <PageTransition>
      <PageMeta
        title="Zen Threading Inc. – Eyebrow Threading in Santa Ana, CA"
        description="Discover gentle eyebrow threading, facial threading, brow tinting, and henna at Zen Threading Inc. in Bristol Warner Marketplace, Santa Ana, CA. Walk-ins welcome."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FAF8F5] zen-surface-glow border-b border-[#E5DED3]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] text-[#0F5C59]/[0.05]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="172" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="142" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 6" />
          <path
            d="M90 250C120 150 220 95 315 120"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M110 300C185 330 280 285 320 205"
            stroke="#9B6B2E"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex min-w-0 flex-col justify-center lg:col-span-7">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                {BUSINESS.shoppingCenter} &middot; {BUSINESS.cityStateZip}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.25rem,6vw,4.35rem)] font-medium leading-[1.06] tracking-tight text-[#2C2623]">
                Precision Threading.
                <br />
                <span className="italic font-normal text-[#0F5C59]">Effortless Grace.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#5E5650] sm:text-[17px]">
                Experience calm, chemical-free eyebrow threading, brow tinting, and botanical henna
                in the heart of Santa Ana. Walk-ins are always welcome at{" "}
                <a
                  href={BUSINESS.shoppingCenterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2C2623] underline decoration-[#9B6B2E]/50 underline-offset-4 transition-colors hover:text-[#0F5C59] hover:decoration-[#0F5C59]"
                >
                  {BUSINESS.shoppingCenter}
                </a>
                —making refined self-care simple to fit into your day.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-7 text-[14px] font-medium text-[#FAF8F5] whitespace-nowrap transition-colors duration-150 hover:bg-[#0B4644] sm:w-auto"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#CFC6B8] bg-white/75 px-7 text-[14px] font-medium text-[#2C2623] whitespace-nowrap transition-colors duration-150 hover:border-[#0F5C59] hover:text-[#0F5C59] sm:w-auto"
                >
                  <MapPin className="h-4 w-4 text-[#9B6B2E]" strokeWidth={1.6} />
                  <span>Get Directions</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5DED3] pt-5 text-[13px] text-[#5E5650]">
                <span>Walk-ins welcome</span>
                <span aria-hidden="true" className="text-[#CFC6B8]">&middot;</span>
                <span>100% cotton thread</span>
                <span aria-hidden="true" className="text-[#CFC6B8]">&middot;</span>
                <span>Easy marketplace parking</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="flex min-w-0 lg:col-span-5">
              <div className="relative flex w-full flex-col items-center justify-between overflow-hidden rounded-[1.75rem] border border-[#E5DED3] bg-white p-6 sm:rounded-[2rem] sm:p-8 lg:p-10 shadow-[0_18px_50px_-30px_rgba(44,38,35,0.22)]">
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 400 460"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <circle cx="200" cy="205" r="158" stroke="#0F5C59" strokeOpacity="0.09" strokeWidth="1" />
                  <circle cx="200" cy="205" r="176" stroke="#9B6B2E" strokeOpacity="0.12" strokeWidth="0.75" strokeDasharray="3 7" />
                </svg>

                <p className="relative z-10 text-[12px] font-medium tracking-[0.14em] text-[#9B6B2E]">
                  Santa Ana, California
                </p>

                <div className="relative z-10 my-5 flex w-full max-w-[220px] items-center justify-center rounded-full bg-[#FAF8F5] p-5 ring-1 ring-[#E5DED3]/80 sm:my-6 sm:max-w-[270px] sm:p-6">
                  <img
                    src={BUSINESS.logoSrc}
                    alt={BUSINESS.logoAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="relative z-10 w-full border-t border-[#E5DED3] pt-4 text-center sm:pt-5">
                  <p className="font-serif text-[20px] font-medium text-[#2C2623]">
                    Calm Beauty &amp; Brow Artistry
                  </p>
                  <p className="mt-1 text-[13px] text-[#5E5650]">
                    Threading &middot; Brow Tinting &middot; Henna
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section aria-label="Studio highlights" className="bg-[#F2EEE7] border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <StaggerItem key={item.id}>
                  <div
                    className={`flex h-full min-w-0 flex-col gap-2.5 ${
                      idx > 0 ? "lg:border-l lg:border-[#DDD5C8] lg:pl-6" : ""
                    }`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F5C59] ring-1 ring-[#E5DED3]">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </div>
                    <h2 className="mt-1 font-serif text-[21px] font-semibold leading-snug text-[#2C2623]">
                      {item.title}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[#5E5650]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Curated Services Overview */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Our Offerings
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,4vw,3rem)] font-medium leading-[1.12] text-[#2C2623]">
                Curated Threading &amp; Enhancement Services
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5E5650]">
                {BUSINESS.pricingNotice} View all 9 services including care tips and FAQs on our
                dedicated services page.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] w-fit items-center gap-1.5 text-[14px] font-medium text-[#0F5C59] whitespace-nowrap underline decoration-[#0F5C59]/30 underline-offset-4 transition-colors hover:decoration-[#0F5C59]"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </FadeIn>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <StaggerItem key={service.id}>
                <article className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#E5DED3] bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5C59]/35 hover:shadow-[0_14px_32px_-22px_rgba(15,92,89,0.25)]">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[12px] font-medium tabular-nums tracking-wider text-[#9B6B2E]">
                        {service.code}
                      </span>
                      <span className="text-[13px] font-medium text-[#0F5C59]">
                        {service.priceLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-[24px] sm:text-[25px] font-semibold text-[#2C2623]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5E5650]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#F0EAE0] pt-4">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.name)}`}
                      className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2C2623] transition-colors hover:text-[#0F5C59]"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <StaggerContainer className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {enhancementServices.map((service) => (
              <StaggerItem key={service.id}>
                <article className="flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl border border-[#E5DED3] bg-[#F2EEE7]/65 p-5 sm:flex-row sm:items-center sm:p-6 transition-colors hover:border-[#0F5C59]/35">
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#9B6B2E]">
                      Beauty &amp; Enhancement &middot; {service.priceLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-[24px] sm:text-[25px] font-semibold text-[#2C2623]">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5E5650]">{service.description}</p>
                  </div>
                  <Link
                    to="/services"
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-full border border-[#CFC6B8] bg-white px-5 text-[13px] font-medium text-[#2C2623] transition-colors hover:border-[#0F5C59] hover:text-[#0F5C59] sm:w-auto"
                  >
                    Details
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* About Teaser */}
      <section className="bg-[#F2EEE7] py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeIn className="min-w-0 lg:col-span-7">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Our Philosophy
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,4vw,3rem)] font-medium leading-[1.12] text-[#2C2623]">
                A Calm Destination for Natural Brow Beauty
              </h2>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-[#5E5650] sm:text-[16px]">
                Inside{" "}
                <a
                  href={BUSINESS.shoppingCenterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#2C2623] underline decoration-[#9B6B2E]/50 underline-offset-4 transition-colors hover:text-[#0F5C59]"
                >
                  <span>{BUSINESS.shoppingCenter}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                </a>
                , {BUSINESS.name} blends traditional cotton-threading precision with an unhurried,
                serene studio space tailored to sensitive skin and natural symmetry.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-6 text-[14px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#0B4644] sm:w-auto"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="min-w-0 lg:col-span-5">
              <div className="rounded-[1.5rem] border border-[#DDD5C8] bg-white p-6 sm:rounded-[1.75rem] sm:p-8">
                <p className="text-[12.5px] font-medium tracking-wide text-[#9B6B2E]">
                  Visit Santa Ana
                </p>
                <p className="mt-2 font-serif text-[23px] sm:text-[25px] font-semibold text-[#2C2623]">
                  {BUSINESS.streetAddress}
                </p>
                <p className="text-[15px] text-[#5E5650]">{BUSINESS.cityStateZip}</p>
                <p className="mt-4 border-t border-[#F0EAE0] pt-4 text-[13.5px] leading-relaxed text-[#5E5650]">
                  {BUSINESS.hoursStatus}
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-medium text-[#0F5C59] hover:underline underline-offset-4"
                >
                  <span>View Map &amp; Contact</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Journal / Blog Preview */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                From the Journal
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-[1.12] text-[#2C2623]">
                Brow Care &amp; Threading Notes
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex min-h-[44px] w-fit items-center gap-1.5 text-[14px] font-medium text-[#0F5C59] whitespace-nowrap underline decoration-[#0F5C59]/30 underline-offset-4 hover:decoration-[#0F5C59]"
            >
              <span>Browse All Posts</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </FadeIn>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5DED3] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5C59]/35">
                  <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                    <BlogCoverArt
                      variant={post.coverVariant}
                      category={post.category}
                      className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-[12px] text-[#7A7168]">
                        <span className="font-medium text-[#9B6B2E]">{post.category}</span>
                        <span className="mx-1.5" aria-hidden="true">&middot;</span>
                        <span>{post.readTime}</span>
                      </p>
                      <h3 className="mt-2.5 font-serif text-[22px] sm:text-[23px] font-semibold leading-snug text-[#2C2623]">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="transition-colors hover:text-[#0F5C59]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-5 inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#0F5C59]"
                    >
                      <span>Read Article</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
