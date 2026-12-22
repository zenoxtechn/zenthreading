import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getBlogBySlug, getRelatedBlogs } from "../data/blogs";
import { BlogCoverArt } from "../components/BlogCoverArt";
import { Breadcrumb } from "../components/Breadcrumb";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, StaggerContainer, StaggerItem } from "../components/MotionPrimitives";

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogBySlug(slug) : undefined;

  if (!post) {
    return (
      <PageTransition>
        <PageMeta
          title="Article Not Found – Zen Threading Inc."
          description="The requested article could not be found. Explore brow care and threading guides on the Zen Threading Inc. blog."
        />
        <section className="bg-[#FAF8F5] py-16 sm:py-24">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] font-medium text-[#2C2623]">
              Article Not Found
            </h1>
            <p className="mt-3 text-[15.5px] text-[#5E5650]">
              This journal note may have moved. Browse all of our brow care and threading guides
              instead.
            </p>
            <Link
              to="/blog"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-7 text-[14px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#0B4644] sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              <span>Back to Blog</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const related = getRelatedBlogs(post.slug, 3);

  return (
    <PageTransition>
      <PageMeta
        title={`${post.title} – Zen Threading Inc.`}
        description={post.excerpt}
      />

      {/* Article Header */}
      <article className="bg-[#FAF8F5]">
        <header className="border-b border-[#E5DED3] bg-[#FAF8F5] zen-surface-glow py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: "Home", to: "/" },
                { label: "Blog", to: "/blog" },
                { label: post.category },
              ]}
            />

            <Link
              to="/blog"
              className="mb-5 inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-medium text-[#0F5C59] transition-colors hover:text-[#0B4644]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              <span>Back to Blog</span>
            </Link>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#7A7168]">
              <span className="font-medium text-[#9B6B2E]">{post.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{post.publishedDate}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-4 break-words font-serif text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.1] tracking-tight text-[#2C2623]">
              {post.title}
            </h1>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#5E5650] sm:text-[17px]">
              {post.excerpt}
            </p>

            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-[#E5DED3]">
              <BlogCoverArt
                variant={post.coverVariant}
                category={post.category}
                className="aspect-[16/10] w-full sm:aspect-[21/9]"
              />
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="bg-white py-12 sm:py-16 lg:py-20 border-b border-[#E5DED3]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
            {post.sections.map((section) => (
              <FadeIn key={section.heading}>
                <section>
                  <h2 className="font-serif text-[30px] font-semibold leading-snug text-[#2C2623]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-[16px] leading-[1.82] text-[#463F3B]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 border-t border-[#F0EAE0] pt-5 text-[15.5px] leading-[1.7] text-[#463F3B]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F5C59]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </FadeIn>
            ))}

            {/* Key Takeaway */}
            <FadeIn>
              <div className="rounded-2xl border border-[#E5DED3] bg-[#F2EEE7]/70 p-6 sm:p-8">
                <p className="text-[12.5px] font-semibold tracking-wider text-[#9B6B2E]">
                  Studio Note
                </p>
                <p className="mt-2 font-serif text-[23px] italic leading-snug text-[#2C2623]">
                  &ldquo;{post.keyTakeaway}&rdquo;
                </p>
              </div>
            </FadeIn>

            {/* Gentle Next Step */}
            <FadeIn>
              <div className="flex flex-col items-start justify-between gap-5 border-t border-[#E5DED3] pt-8 sm:flex-row sm:items-center">
                <p className="text-[15px] text-[#5E5650]">
                  Have a question before your next visit in Santa Ana?
                </p>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <Link
                    to="/services"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CFC6B8] px-5 text-[13.5px] font-medium text-[#2C2623] transition-colors hover:border-[#0F5C59] hover:text-[#0F5C59] sm:w-auto"
                  >
                    View Services
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0F5C59] px-5 text-[13.5px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#0B4644] sm:w-auto"
                  >
                    Visit Studio
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                Keep Reading
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.75rem,3vw,2.2rem)] font-medium text-[#2C2623]">
                Related Posts
              </h2>
            </div>
            <Link
              to="/blog"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-medium text-[#0F5C59] hover:underline underline-offset-4"
            >
              <span>All articles</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </FadeIn>

          <StaggerContainer className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <StaggerItem key={item.slug}>
                <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5DED3] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5C59]/35">
                  <Link to={`/blog/${item.slug}`} className="block overflow-hidden">
                    <BlogCoverArt
                      variant={item.coverVariant}
                      category={item.category}
                      className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[12px] text-[#7A7168]">
                        <span className="font-medium text-[#9B6B2E]">{item.category}</span>
                        <span className="mx-1.5" aria-hidden="true">&middot;</span>
                        <span>{item.readTime}</span>
                      </p>
                      <h3 className="mt-2 font-serif text-[21px] sm:text-[22px] font-semibold leading-snug text-[#2C2623]">
                        <Link
                          to={`/blog/${item.slug}`}
                          className="transition-colors hover:text-[#0F5C59]"
                        >
                          {item.title}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="mt-4 inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#0F5C59]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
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
