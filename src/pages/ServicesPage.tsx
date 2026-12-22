import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import {
  BUSINESS,
  SERVICE_CATEGORIES,
  SERVICE_FAQS,
  SERVICES,
  type ServiceCategoryId,
} from "../data/business";
import { Breadcrumb } from "../components/Breadcrumb";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, ZEN_EASE } from "../components/MotionPrimitives";

type FilterOption = "all" | ServiceCategoryId;

export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(SERVICE_FAQS[0]?.id ?? null);

  const visibleCategories =
    activeFilter === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: "all", label: "All" },
    { id: "threading", label: "Threading" },
    { id: "enhancement", label: "Beauty & Enhancement" },
  ];

  return (
    <PageTransition>
      <PageMeta
        title="Services – Eyebrow Threading, Tinting & Henna | Zen Threading Inc."
        description="Explore all 9 eyebrow threading, facial threading, brow tinting, and botanical henna services at Zen Threading Inc. in Santa Ana, California."
      />

      {/* Services Hero */}
      <section className="border-b border-[#E5DED3] bg-[#FAF8F5] zen-surface-glow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Services" }]} />

          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <FadeIn className="max-w-2xl min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Service Menu
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.15rem,5.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-[#2C2623]">
                Threading, Tinting &amp; Botanical Henna
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5E5650] sm:text-[16px]">
                {BUSINESS.pricingNotice} Every service is performed with calm pacing and clean,
                single-use cotton thread.
              </p>
            </FadeIn>

            {/* Animated Filter Tabs: neat horizontal scroll on ultra-narrow phones, crisp pill bar on desktop */}
            <FadeIn delay={0.08} className="max-w-full overflow-x-auto no-scrollbar pb-1 -mb-1">
              <div
                role="tablist"
                aria-label="Filter services"
                className="inline-flex min-w-max items-center gap-1 rounded-full border border-[#E5DED3] bg-[#F2EEE7]/90 p-1"
              >
                {filterTabs.map((tab) => {
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`relative min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                        active ? "text-[#FAF8F5]" : "text-[#5E5650] hover:text-[#2C2623]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="services-filter-pill"
                          transition={{ duration: 0.32, ease: ZEN_EASE }}
                          className="absolute inset-0 rounded-full bg-[#0F5C59]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Detailed Categorized Services List */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: ZEN_EASE }}
              className="space-y-14 sm:space-y-16"
            >
              {visibleCategories.map((category) => {
                const items = SERVICES.filter((s) => s.category === category.id);
                const isEnhancement = category.id === "enhancement";

                return (
                  <div key={category.id}>
                    <div className="flex flex-col gap-1.5 border-b border-[#E5DED3] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="min-w-0">
                        <h2 className="font-serif text-[clamp(1.75rem,3vw,2rem)] font-medium text-[#2C2623]">
                          {category.title}
                        </h2>
                        <p className="mt-1 max-w-2xl text-[14.5px] text-[#5E5650]">
                          {category.subtitle}
                        </p>
                      </div>
                      <span className="text-[13px] tabular-nums text-[#7A7168] whitespace-nowrap">
                        {items.length} {items.length === 1 ? "service" : "services"}
                      </span>
                    </div>

                    <div
                      className={`mt-7 grid gap-5 sm:mt-8 sm:gap-6 ${
                        isEnhancement
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {items.map((service) => (
                        <article
                          key={service.id}
                          className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#E5DED3] bg-[#FAF8F5] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5C59]/35 hover:bg-white hover:shadow-[0_14px_32px_-22px_rgba(15,92,89,0.28)] sm:p-6"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="text-[12px] font-medium tabular-nums tracking-wider text-[#9B6B2E]">
                                {service.code}
                              </span>
                              <span className="text-[13px] font-medium tabular-nums text-[#0F5C59]">
                                {service.priceLabel}
                              </span>
                            </div>

                            <h3 className="mt-3 font-serif text-[24px] sm:text-[26px] font-semibold leading-tight text-[#2C2623]">
                              {service.name}
                            </h3>
                            <p className="mt-2.5 text-[14px] leading-relaxed text-[#5E5650]">
                              {service.description}
                            </p>

                            <dl className="mt-5 space-y-2.5 border-t border-[#E5DED3]/80 pt-4 text-[13px]">
                              <div>
                                <dt className="font-semibold text-[#2C2623]">Best for</dt>
                                <dd className="mt-0.5 text-[#5E5650]">{service.bestFor}</dd>
                              </div>
                              <div>
                                <dt className="font-semibold text-[#2C2623]">Quick care tip</dt>
                                <dd className="mt-0.5 text-[#5E5650]">{service.quickCareTip}</dd>
                              </div>
                            </dl>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DED3]/80 pt-4">
                            <span className="text-[12px] text-[#7A7168]">
                              {service.durationNote}
                            </span>
                            <Link
                              to={`/contact?service=${encodeURIComponent(service.name)}`}
                              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2C2623] whitespace-nowrap transition-colors hover:text-[#0F5C59]"
                            >
                              <span>Ask about this</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                strokeWidth={1.7}
                              />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightweight GPU-Friendly FAQ Accordion */}
      <section className="bg-[#F2EEE7] py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
              Helpful Answers
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-tight text-[#2C2623]">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="mt-10 divide-y divide-[#DDD5C8] rounded-2xl border border-[#DDD5C8] bg-white">
            {SERVICE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF8F5]/70 sm:gap-6 sm:px-6 sm:py-5"
                  >
                    <span className="font-serif text-[20px] sm:text-[21px] font-semibold leading-snug text-[#2C2623]">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.24, ease: ZEN_EASE }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EEE7] text-[#0F5C59]"
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={1.7} />
                    </motion.span>
                  </button>

                  <div
                    id={`faq-panel-${faq.id}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <motion.p
                        initial={false}
                        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -4 }}
                        transition={{ duration: 0.24, ease: ZEN_EASE }}
                        className="px-5 pb-5 text-[15px] leading-[1.7] text-[#5E5650] sm:px-6 sm:pb-6"
                      >
                        {faq.answer}
                      </motion.p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-[#E5DED3] bg-white p-6 sm:rounded-[2rem] sm:p-10 md:flex-row md:items-center lg:p-12">
            <div className="min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                {BUSINESS.shoppingCenter}
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.7rem,3vw,2.5rem)] font-medium text-[#2C2623]">
                Visit Us for Walk-In Service in Santa Ana
              </h2>
              <p className="mt-2 text-[14.5px] text-[#5E5650]">{BUSINESS.fullAddress}</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-7 text-[14px] font-medium text-[#FAF8F5] whitespace-nowrap transition-colors hover:bg-[#0B4644] md:w-auto"
            >
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>Directions &amp; Contact</span>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
