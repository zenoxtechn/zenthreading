import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from "../data/blogs";
import { BlogCoverArt } from "../components/BlogCoverArt";
import { Breadcrumb } from "../components/Breadcrumb";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, ZEN_EASE } from "../components/MotionPrimitives";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <PageTransition>
      <PageMeta
        title="Journal & Brow Care Tips – Zen Threading Inc."
        description="Read calm, practical guides on eyebrow threading, waxing comparisons, eyebrow tinting aftercare, and botanical henna tips from Zen Threading Inc."
      />

      {/* Blog Hero */}
      <section className="border-b border-[#E5DED3] bg-[#FAF8F5] zen-surface-glow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />

          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <FadeIn className="max-w-2xl min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                The Studio Journal
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.15rem,5.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-[#2C2623]">
                Care Guides &amp; Beauty Notes
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5E5650] sm:text-[16px]">
                Thoughtful, easy-to-read tips on preparing for threading, caring for sensitive skin,
                and keeping eyebrow tints and henna looking luminous.
              </p>
            </FadeIn>

            {/* Category Filter Pills: wrap neatly on phones & desktops with comfortable tap height */}
            <FadeIn delay={0.08} className="max-w-full">
              <div
                role="tablist"
                aria-label="Filter articles by category"
                className="flex flex-wrap items-center gap-2"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`relative min-h-[40px] rounded-full border px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                        active
                          ? "border-[#0F5C59] text-[#FAF8F5]"
                          : "border-[#E5DED3] bg-white text-[#5E5650] hover:border-[#0F5C59]/40 hover:text-[#2C2623]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="blog-filter-pill"
                          transition={{ duration: 0.3, ease: ZEN_EASE }}
                          className="absolute inset-0 rounded-full bg-[#0F5C59]"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Editorial Grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3) */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: ZEN_EASE }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            >
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-[#E5DED3] bg-[#FAF8F5] transition-all duration-200 hover:-translate-y-1 hover:border-[#0F5C59]/35 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(15,92,89,0.28)]"
                >
                  <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                    <BlogCoverArt
                      variant={post.coverVariant}
                      category={post.category}
                      className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#7A7168]">
                        <span className="font-medium text-[#9B6B2E]">{post.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.publishedDate}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2 className="mt-3 font-serif text-[24px] sm:text-[25px] font-semibold leading-snug text-[#2C2623]">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="transition-colors hover:text-[#0F5C59]"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5E5650]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#E5DED3]/80 pt-4">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-[13.5px] font-medium text-[#0F5C59] transition-colors hover:text-[#0B4644]"
                      >
                        <span>Read Article</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                          strokeWidth={1.6}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}
