export type BlogCategory = "Brow Care" | "Threading Guide" | "Tinting" | "Henna";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  coverVariant: "jade-arch" | "bronze-silk" | "linen-botanical" | "obsidian-moon";
  sections: BlogSection[];
  keyTakeaway: string;
}

export const BLOG_CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Threading Guide",
  "Brow Care",
  "Tinting",
  "Henna",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "threading-vs-waxing-why-your-brows-will-love-threading",
    title: "Threading vs. Waxing: Why Your Brows Will Love Threading",
    category: "Threading Guide",
    readTime: "4 min read",
    publishedDate: "March 18, 2026",
    excerpt:
      "A calm look at how 100% cotton thread compares to hot wax for precision shaping, comfort, and sensitive skin.",
    coverVariant: "jade-arch",
    sections: [
      {
        heading: "Precision Without Compromising Skin",
        paragraphs: [
          "Both waxing and threading aim to tidy and shape the brows, yet the experience on your skin is remarkably different. Waxing relies on warmed resin applied across an area of skin, pulling up both hair and a fine surface layer of skin cells at once.",
          "Threading uses a simple, twisted strand of pure cotton thread rolled deftly across the hair line. It catches hair cleanly from the follicle—without applying heat, fragrance, or adhesive.",
        ],
      },
      {
        heading: "Why Guests With Sensitive Skin Switch",
        paragraphs: [
          "If your skin flushes easily or feels tight after waxing, cotton threading offers a much gentler alternative. Because nothing sticks to the skin itself, redness tends to be mild and settles quickly.",
        ],
        bullets: [
          "Zero risk of heat burns or sticky wax residue left on your face.",
          "Hair-by-hair control for balanced arches that honor your natural brow shape.",
          "Gentle enough for guests who prefer a clean, chemical-free beauty routine.",
          "Works smoothly on short, fine stray hairs without waiting for long regrowth.",
        ],
      },
      {
        heading: "Finding Your Ideal Rhythm",
        paragraphs: [
          "Every brow grows at a slightly different pace, so maintenance depends on your natural fullness and personal preference. Stopping by every few weeks keeps your arches crisp and effortless—making daily styling as simple as a quick brush upward.",
        ],
      },
    ],
    keyTakeaway:
      "For cleaner arches, gentler skin recovery, and a completely chemical-free process, cotton threading stands out as a timeless brow ritual.",
  },
  {
    slug: "how-to-make-your-eyebrow-tint-last-longer",
    title: "How to Make Your Eyebrow Tint Last Longer",
    category: "Tinting",
    readTime: "3 min read",
    publishedDate: "March 09, 2026",
    excerpt:
      "Simple daily habits—from your first 24 hours to choosing the right cleanser—that keep freshly tinted brows looking rich and natural.",
    coverVariant: "bronze-silk",
    sections: [
      {
        heading: "Protect the First 24 Hours",
        paragraphs: [
          "The very first day after an eyebrow tint is when the color settles most deeply into the hair shaft. Giving your brows a calm, dry window right after leaving the studio makes a noticeable difference in longevity.",
          "Try to avoid steamy showers, vigorous workouts, swimming, and direct facial washing over the brow bone for the initial 24 hours.",
        ],
      },
      {
        heading: "Rethink What Touches Your Brows",
        paragraphs: [
          "Rich cleansing oils, physical scrubs, and active exfoliating acids slowly lift tint pigments faster than plain water. When washing your face, sweep gentle products around the brow area rather than scrubbing directly across them.",
        ],
        bullets: [
          "Switch to a mild, oil-free gel cleanser around the eye and brow zone.",
          "Pat brows dry with a soft towel instead of rubbing side to side.",
          "Apply SPF carefully along the brow edge to slow sun-related fading.",
          "Keep thick night balms and retinoids just outside the brow hairs.",
        ],
      },
      {
        heading: "Keep It Effortless Between Visits",
        paragraphs: [
          "One of the best parts of eyebrow tinting is waking up to softly defined brows before touching a pencil or powder. A clear brow gel is usually all you need to highlight the texture and hold your shape cleanly through the day.",
        ],
      },
    ],
    keyTakeaway:
      "Keeping tinted brows dry for 24 hours and using gentle, oil-free care nearby helps soft color stay fresh and even longer.",
  },
  {
    slug: "first-time-getting-henna-heres-what-to-expect",
    title: "First Time Getting Henna? Here's What to Expect",
    category: "Henna",
    readTime: "4 min read",
    publishedDate: "February 24, 2026",
    excerpt:
      "Everything you should know before your first henna session—from clean prep to how the botanical stain deepens into a warm, lasting tone.",
    coverVariant: "linen-botanical",
    sections: [
      {
        heading: "Before You Arrive",
        paragraphs: [
          "Botanical henna bonds best with clean, dry skin. On the day of your visit, gently wash the area where the henna will be applied and skip heavy lotions, body oils, or fragranced sprays right before stopping in.",
          "Wearing comfortable clothing that leaves the design area easy to access also helps you relax without worrying about brushing against wet paste.",
        ],
      },
      {
        heading: "Watching the Color Mature",
        paragraphs: [
          "Do not be surprised if your henna looks lighter immediately after the dried paste flakes off. Traditional plant-based henna starts as a bright tangerine or soft amber tone and naturally oxidizes over the next 24 to 48 hours.",
        ],
        bullets: [
          "Allow the paste to dry completely in place—patience gives richer color.",
          "Brush or flake off dried paste gently rather than scrubbing with soapy water.",
          "Keep the design away from chlorine and frequent exfoliation to extend wear.",
          "A touch of natural balm before showering helps shield the stain gently.",
        ],
      },
      {
        heading: "A Quiet, Timeless Art Form",
        paragraphs: [
          "Whether you are preparing for a family celebration or simply treating yourself to delicate botanical linework, henna invites you to slow down and enjoy the moment. Feel free to email us ahead with inspiration or questions before visiting our Santa Ana studio.",
        ],
      },
    ],
    keyTakeaway:
      "Arrive with clean, lotion-free skin and let natural time do the rest—botanical henna deepens gracefully over 24 to 48 hours.",
  },
  {
    slug: "simple-pre-and-post-threading-skincare-tips",
    title: "Simple Pre- & Post-Threading Skincare Tips",
    category: "Brow Care",
    readTime: "3 min read",
    publishedDate: "February 11, 2026",
    excerpt:
      "A gentle checklist before and after your studio visit so threading feels comfortable and leaves skin calm and luminous.",
    coverVariant: "obsidian-moon",
    sections: [
      {
        heading: "Before You Step In",
        paragraphs: [
          "Arriving with clean skin allows the cotton thread to glide evenly without catching excess oil or heavy foundation. If you are coming straight from work, a light blot or quick splash around the brows makes the session even smoother.",
          "Let your specialist know if your skin has recently been feeling extra dry or sensitive, or if you prefer a softer, fuller shape over a sharper arch.",
        ],
      },
      {
        heading: "Gentle Care Immediately Afterward",
        paragraphs: [
          "Freshly opened follicles prefer calm, breathable care for the first few hours after threading. Most guests leave feeling completely comfortable, and a few mindful steps keep redness to a minimum.",
        ],
        bullets: [
          "Avoid touching or resting your chin on your hands right after facial threading.",
          "Hold off on heavy foundation, fragranced serums, and direct steam for a few hours.",
          "Reach for cooling aloe vera or a simple, fragrance-free moisturizer if skin feels warm.",
          "Pause strong exfoliants or retinoids on threaded areas until the next evening.",
        ],
      },
      {
        heading: "Make It a Calm Routine",
        paragraphs: [
          "Threading works best when it feels unhurried and simple. Pairing clean studio care with gentle home hydration keeps both your skin barrier and your brows looking balanced year-round.",
        ],
      },
    ],
    keyTakeaway:
      "Clean prep, hands-off recovery, and soothing fragrance-free hydration keep freshly threaded skin calm and glowing.",
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogs(currentSlug: string, limit = 3): BlogPost[] {
  const current = getBlogBySlug(currentSlug);
  const others = BLOG_POSTS.filter((post) => post.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((post) => post.category === current.category);
  const remaining = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...remaining].slice(0, limit);
}
