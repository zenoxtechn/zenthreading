import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { BUSINESS } from "../data/business";
import { Breadcrumb } from "../components/Breadcrumb";
import { PageMeta } from "../components/PageMeta";
import { FadeIn, PageTransition, ZEN_EASE } from "../components/MotionPrimitives";

interface ContactPageProps {
  onShowToast: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ onShowToast }: ContactPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const serviceQuery = searchParams.get("service");

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (!serviceQuery) return;
    setSubmitted(null);
    setValues((prev) => ({
      ...prev,
      message: `Hello Zen Threading Inc., I would like to inquire about pricing and availability for ${serviceQuery}.`,
    }));
    setErrors((prev) => ({ ...prev, message: undefined }));
  }, [serviceQuery]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    } else if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter at least 2 characters.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address (for example, name@example.com).";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please include a short message or question.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Please share a few more details so we can help you.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleaned: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    setSubmitted(cleaned);
    setValues({ name: "", email: "", message: "" });
    if (serviceQuery) {
      searchParams.delete("service");
      setSearchParams(searchParams, { replace: true });
    }
    onShowToast("Thank you for reaching out. Your inquiry has been received.");
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopiedAddress(true);
      onShowToast("Studio address copied to clipboard.");
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      onShowToast("Could not copy automatically. Please copy the address shown.");
    }
  };

  const mailtoDraftHref = submitted
    ? `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
        `Studio Inquiry from ${submitted.name}`,
      )}&body=${encodeURIComponent(`${submitted.message}\n\nReply to: ${submitted.email}`)}`
    : `mailto:${BUSINESS.email}`;

  return (
    <PageTransition>
      <PageMeta
        title="Contact & Directions – Zen Threading Inc. | Santa Ana, CA"
        description="Find Zen Threading Inc. at 1317 West Warner Avenue, Santa Ana, CA 92704 inside Bristol Warner Marketplace. Email us or get directions today."
      />

      {/* Contact Hero */}
      <section className="border-b border-[#E5DED3] bg-[#FAF8F5] zen-surface-glow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <FadeIn className="max-w-2xl min-w-0">
            <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
              Visit &amp; Connect
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.15rem,5.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-[#2C2623]">
              We Are Here to Welcome You
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5E5650] sm:text-[16px]">
              Find us at {BUSINESS.shoppingCenter} in Santa Ana with easy parking and walk-in
              availability. Send a question anytime using the form below.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Two-Column Contact Details & Form */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-b border-[#E5DED3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Full Contact Details + Business Hours Card */}
            <FadeIn className="min-w-0 space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#E5DED3] bg-[#FAF8F5] p-5 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EFEF] text-[#0F5C59]">
                    <MapPin className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-sans text-[13px] font-semibold tracking-wide text-[#7A7168]">
                      Studio Address
                    </h2>
                    <p className="mt-1 text-[16px] font-medium text-[#2C2623]">
                      {BUSINESS.streetAddress}
                    </p>
                    <p className="text-[15px] text-[#5E5650]">{BUSINESS.cityStateZip}</p>
                    <p className="mt-1.5 text-[14px] text-[#5E5650]">
                      Shopping Center:{" "}
                      <a
                        href={BUSINESS.shoppingCenterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#0F5C59] underline decoration-[#0F5C59]/30 underline-offset-4 transition-colors hover:decoration-[#0F5C59]"
                      >
                        <span className="break-words">{BUSINESS.shoppingCenter}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                      </a>
                    </p>

                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      <a
                        href={BUSINESS.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#0F5C59] px-5 text-[13.5px] font-medium text-[#FAF8F5] whitespace-nowrap transition-colors hover:bg-[#0B4644] sm:w-auto"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#E5DED3] bg-white px-4 text-[13.5px] font-medium text-[#2C2623] whitespace-nowrap transition-colors hover:border-[#0F5C59]/40 hover:text-[#0F5C59] sm:w-auto"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0F5C59]" strokeWidth={1.8} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-[#E5DED3]" />

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EFEF] text-[#0F5C59]">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-sans text-[13px] font-semibold tracking-wide text-[#7A7168]">
                      Email
                    </h2>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="mt-1 inline-block break-all text-[15px] font-medium text-[#2C2623] underline decoration-[#CFC6B8] underline-offset-4 transition-colors hover:text-[#0F5C59] hover:decoration-[#0F5C59]"
                    >
                      {BUSINESS.email}
                    </a>
                    <p className="mt-1 text-[13px] text-[#7A7168]">
                      Direct phone line updating soon.
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="rounded-2xl border border-[#E5DED3] bg-[#F2EEE7]/70 p-5 sm:p-8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#9B6B2E] ring-1 ring-[#E5DED3]">
                    <Clock className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-[22px] sm:text-[23px] font-semibold text-[#2C2623]">
                      Business Hours
                    </h2>
                    <p className="mt-1 text-[15px] font-medium text-[#2C2623]">
                      {BUSINESS.hoursStatus}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5E5650]">
                      {BUSINESS.hoursNote}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right Side: Interactive Inquiry Form */}
            <FadeIn delay={0.08} className="min-w-0 lg:col-span-7">
              <div className="rounded-2xl border border-[#E5DED3] bg-[#FAF8F5] p-5 sm:p-8 lg:p-10">
                <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">
                  Inquiry Form
                </p>
                <h2 className="mt-1.5 font-serif text-[clamp(1.75rem,3vw,2rem)] font-medium leading-tight text-[#2C2623]">
                  Send a Message
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#5E5650]">
                  Ask about eyebrow threading, tinting, henna, or visiting our studio.
                </p>

                {serviceQuery && !submitted && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0F5C59]/20 bg-[#E6EFEF]/70 px-4 py-2.5 text-[13px] text-[#0F5C59]">
                    <span>
                      Inquiring about <strong>{serviceQuery}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        searchParams.delete("service");
                        setSearchParams(searchParams, { replace: true });
                        setValues((prev) => ({ ...prev, message: "" }));
                      }}
                      className="min-h-[32px] font-medium underline underline-offset-2 hover:text-[#0B4644]"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: ZEN_EASE }}
                      className="mt-8 rounded-2xl border border-[#0F5C59]/25 bg-[#E6EFEF]/60 p-5 sm:p-7"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C59]"
                          strokeWidth={1.7}
                        />
                        <div className="min-w-0">
                          <h3 className="font-serif text-[23px] sm:text-[24px] font-semibold text-[#2C2623]">
                            Thank you, {submitted.name}
                          </h3>
                          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#5E5650]">
                            Your message for {BUSINESS.name} has been confirmed. You can also send
                            it directly from your email app so it arrives right in our inbox at{" "}
                            <span className="break-all font-medium text-[#2C2623]">
                              {BUSINESS.email}
                            </span>
                            .
                          </p>
                          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                            <a
                              href={mailtoDraftHref}
                              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-5 text-[13.5px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#0B4644] sm:w-auto"
                            >
                              <Mail className="h-3.5 w-3.5" strokeWidth={1.7} />
                              <span>Send via Email App</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => setSubmitted(null)}
                              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CFC6B8] bg-white px-5 text-[13.5px] font-medium text-[#2C2623] transition-colors hover:border-[#0F5C59]/40 hover:text-[#0F5C59] sm:w-auto"
                            >
                              Write Another Message
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-7 space-y-5"
                    >
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13.5px] font-medium text-[#2C2623]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          placeholder="Your full name"
                          className={`mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#2C2623] placeholder:text-[#9A9085] transition-colors focus:outline-none focus:ring-2 ${
                            errors.name
                              ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15"
                              : "border-[#E5DED3] focus:border-[#0F5C59] focus:ring-[#0F5C59]/15"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#B42318]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13.5px] font-medium text-[#2C2623]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          placeholder="you@example.com"
                          className={`mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[16px] sm:text-[15px] text-[#2C2623] placeholder:text-[#9A9085] transition-colors focus:outline-none focus:ring-2 ${
                            errors.email
                              ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15"
                              : "border-[#E5DED3] focus:border-[#0F5C59] focus:ring-[#0F5C59]/15"
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#B42318]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[13.5px] font-medium text-[#2C2623]"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={values.message}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, message: e.target.value }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "contact-message-error" : undefined}
                          placeholder="How can we help you? Ask about threading, brow tinting, henna, or visiting hours."
                          className={`mt-2 block w-full resize-y rounded-xl border bg-white px-4 py-3 text-[16px] sm:text-[15px] leading-relaxed text-[#2C2623] placeholder:text-[#9A9085] transition-colors focus:outline-none focus:ring-2 ${
                            errors.message
                              ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15"
                              : "border-[#E5DED3] focus:border-[#0F5C59] focus:ring-[#0F5C59]/15"
                          }`}
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#B42318]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0F5C59] px-7 text-[14px] font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#0B4644]"
                      >
                        <Send className="h-4 w-4" strokeWidth={1.6} />
                        <span>Send Message</span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Full-Width Embedded Google Map with Responsive Aspect Ratio */}
      <section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-[13px] font-medium tracking-wide text-[#9B6B2E]">Map</p>
              <h2 className="mt-1 font-serif text-[clamp(1.75rem,3vw,2.2rem)] font-medium text-[#2C2623]">
                Find Us in Santa Ana
              </h2>
            </div>
            <a
              href={BUSINESS.googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] w-fit items-center gap-1.5 text-[14px] font-medium text-[#0F5C59] underline decoration-[#0F5C59]/30 underline-offset-4 hover:decoration-[#0F5C59]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
            </a>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="overflow-hidden rounded-[1.25rem] border border-[#E5DED3] bg-[#F2EEE7] sm:rounded-[1.5rem]">
              <iframe
                title={`Google Map showing ${BUSINESS.name} at ${BUSINESS.fullAddress}`}
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border-0 sm:aspect-[16/9] lg:aspect-[21/9]"
                allowFullScreen
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
