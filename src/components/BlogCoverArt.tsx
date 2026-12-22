import type { BlogPost } from "../data/blogs";

interface BlogCoverArtProps {
  variant: BlogPost["coverVariant"];
  category: string;
  className?: string;
}

export function BlogCoverArt({ variant, category, className = "" }: BlogCoverArtProps) {
  if (variant === "jade-arch") {
    return (
      <div
        className={`relative flex items-end justify-between overflow-hidden bg-[#0F5C59] p-6 text-[#FAF8F5] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 220"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="290" cy="40" r="120" stroke="#C9A465" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="290" cy="40" r="88" stroke="#FAF8F5" strokeOpacity="0.14" strokeWidth="0.9" />
          <path
            d="M40 190C110 95 215 70 330 120"
            stroke="#FAF8F5"
            strokeOpacity="0.26"
            strokeWidth="1.2"
          />
          <path
            d="M25 215C110 135 235 120 345 160"
            stroke="#C9A465"
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
        <span className="relative z-10 font-serif text-[26px] italic leading-none text-[#FAF8F5]/95">
          {category}
        </span>
        <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#C9A465]" aria-hidden="true" />
      </div>
    );
  }

  if (variant === "bronze-silk") {
    return (
      <div
        className={`relative flex items-end justify-between overflow-hidden bg-[#8D622A] p-6 text-[#FAF8F5] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 220"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-10 165C95 90 175 180 280 80C320 42 355 55 380 35"
            stroke="#FAF8F5"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <path
            d="M-10 195C95 120 175 210 280 110C320 72 355 85 380 65"
            stroke="#FAF8F5"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
          <circle cx="84" cy="64" r="44" stroke="#FAF8F5" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
        <span className="relative z-10 font-serif text-[26px] italic leading-none text-[#FAF8F5]/95">
          {category}
        </span>
        <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#FAF8F5]/80" aria-hidden="true" />
      </div>
    );
  }

  if (variant === "linen-botanical") {
    return (
      <div
        className={`relative flex items-end justify-between overflow-hidden bg-[#EAE2D6] p-6 text-[#2C2623] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 220"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M210 210C185 150 205 70 275 30C295 95 275 165 210 210Z"
            stroke="#0F5C59"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <path
            d="M210 210C230 140 250 85 275 30"
            stroke="#9B6B2E"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          <circle cx="110" cy="110" r="68" stroke="#9B6B2E" strokeOpacity="0.24" strokeWidth="0.9" strokeDasharray="3 6" />
        </svg>
        <span className="relative z-10 font-serif text-[26px] italic leading-none text-[#0F5C59]">
          {category}
        </span>
        <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#9B6B2E]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-end justify-between overflow-hidden bg-[#26211E] p-6 text-[#FAF8F5] ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="265" cy="96" r="76" stroke="#C9A465" strokeOpacity="0.34" strokeWidth="1" />
        <circle cx="288" cy="96" r="62" stroke="#0F5C59" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="30" y1="158" x2="178" y2="158" stroke="#C9A465" strokeOpacity="0.32" strokeWidth="0.9" />
        <circle cx="110" cy="70" r="18" stroke="#FAF8F5" strokeOpacity="0.22" strokeWidth="0.9" />
      </svg>
      <span className="relative z-10 font-serif text-[26px] italic leading-none text-[#FAF8F5]/95">
        {category}
      </span>
      <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#5CC2B3]" aria-hidden="true" />
    </div>
  );
}
