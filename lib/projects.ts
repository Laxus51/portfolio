import type { Project } from "./types";

export const projects: Project[] = [
  // ---------------------------------------------------------------
  // FEATURED — flagship brand identity systems
  // ---------------------------------------------------------------
  {
    slug: "royal-gates-salon",
    title: "Royal Gates Salon",
    category: "Brand Identity",
    year: "TODO",
    importance: "featured",
    order: 1,
    composition: { span: 12 },
    accentColor: "#B08D57",
    coverImage: {
      src: "/work/royal-gates-salon/hero.jpg",
      alt: "Royal Gates Salon wordmark over a barbershop interior",
      width: 5760,
      height: 3120,
    },
    overview:
      "Royal Gates Salon called for an identity that reads as confidently as a hot towel shave. The mark pairs a slim serif wordmark with a small crown motif, built to hold up in matte black signage, embossed packaging, and everyday stationery without losing its precision.",
    role: "Brand & Visual Identity",
    sections: [
      {
        type: "split",
        caption: "Signage and stationery in situ.",
        images: [
          {
            src: "/work/royal-gates-salon/storefront.jpg",
            alt: "Royal Gates Salon storefront signage and business card mockup",
            width: 3852,
            height: 1081,
          },
          {
            src: "/work/royal-gates-salon/box.jpg",
            alt: "Royal Gates Salon illuminated wall sign",
            width: 1920,
            height: 1081,
          },
        ],
      },
      {
        type: "grid",
        caption: "The mark across light and dark.",
        images: [
          {
            src: "/work/royal-gates-salon/marks.png",
            alt: "Royal Gates Salon logo lockups and color palette",
            width: 5760,
            height: 3840,
          },
        ],
      },
      {
        type: "detail",
        caption: "Apparel applications.",
        images: [
          {
            src: "/work/royal-gates-salon/teecap.jpg",
            alt: "Royal Gates Salon branded t-shirt and cap mockups",
            width: 1907,
            height: 1081,
          },
        ],
      },
    ],
    closingImage: {
      src: "/work/royal-gates-salon/flatlay.jpg",
      alt: "Royal Gates Salon grooming tools flat lay",
      width: 1920,
      height: 1081,
    },
  },
  {
    slug: "denim-rush",
    title: "Denim Rush",
    category: "Brand Identity",
    year: "TODO",
    importance: "featured",
    order: 2,
    composition: { span: 6 },
    accentColor: "#2F4157",
    coverImage: {
      src: "/work/denim-rush/hero.jpg",
      alt: "Denim Rush wordmark over a denim store interior",
      width: 2000,
      height: 1331,
    },
    overview:
      "Denim Rush is a menswear label built around raw materials — denim, leather, brushed metal. The identity leans on a sharp negative-space monogram that reads at a glance, extended across fragrance packaging, footwear, and leather goods without feeling like a sticker applied after the fact.",
    role: "Brand & Visual Identity",
    sections: [
      {
        type: "full",
        caption: "Footwear and packaging.",
        images: [
          {
            src: "/work/denim-rush/shoesbox.jpg",
            alt: "Denim Rush leather shoes and branded packaging box",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        type: "grid",
        caption: "The monogram across light and dark.",
        images: [
          {
            src: "/work/denim-rush/marks.png",
            alt: "Denim Rush logo lockups on black and white",
            width: 1921,
            height: 794,
          },
        ],
      },
      {
        type: "detail",
        caption: "Debossed into raw denim.",
        images: [
          {
            src: "/work/denim-rush/embossed.jpg",
            alt: "Denim Rush monogram embossed into denim texture",
            width: 1921,
            height: 773,
          },
        ],
      },
      {
        type: "split",
        caption: "Stationery and fragrance packaging.",
        images: [
          {
            src: "/work/denim-rush/cardperfume.jpg",
            alt: "Denim Rush business card on stone, and Bold fragrance bottle",
            width: 4048,
            height: 1190,
          },
        ],
      },
      {
        type: "split",
        caption: "Hang-tag and everyday wear.",
        images: [
          {
            src: "/work/denim-rush/tagpocket.jpg",
            alt: "Denim Rush hang tag and jeans back pocket branding",
            width: 3618,
            height: 1100,
          },
        ],
      },
    ],
    closingImage: {
      src: "/work/denim-rush/watchsocial.jpg",
      alt: "Denim Rush watch flat lay beside a Fashion Can Be Retro social post",
      width: 3556,
      height: 2000,
    },
  },
  {
    slug: "ravena-beauty",
    title: "Ravena Beauty",
    category: "Brand Identity",
    year: "TODO",
    importance: "featured",
    order: 3,
    composition: { span: 6 },
    accentColor: "#C98CA0",
    coverImage: {
      src: "/work/ravena-beauty/hero.jpg",
      alt: "Ravena wordmark surrounded by cosmetics flat lay",
      width: 1920,
      height: 1080,
    },
    overview:
      "Ravena is a beauty and cosmetics line positioned around softness and precision in equal measure. A monogram built from a single confident stroke anchors a rose and ivory palette that carries from storefront signage through to individual product packaging.",
    role: "Brand & Visual Identity",
    sections: [
      {
        type: "full",
        caption: "Essential oil packaging concept.",
        images: [
          {
            src: "/work/ravena-beauty/essentialoil.jpg",
            alt: "Ravena essential oil advertisement on a pink patterned background",
            width: 3556,
            height: 2000,
          },
        ],
      },
      {
        type: "grid",
        caption: "Wordmark, monogram, and seal.",
        images: [
          {
            src: "/work/ravena-beauty/marks.png",
            alt: "Ravena logo lockups on pink and white",
            width: 5760,
            height: 2880,
          },
        ],
      },
      {
        type: "detail",
        caption: "Stationery.",
        images: [
          {
            src: "/work/ravena-beauty/stationery.jpg",
            alt: "Ravena business card mockup on marble and dark stone",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        type: "split",
        caption: "Framed print and storefront signage.",
        images: [
          {
            src: "/work/ravena-beauty/framestore.jpg",
            alt: "Ravena framed print in an interior, and storefront signage",
            width: 6812,
            height: 2400,
          },
        ],
      },
    ],
    closingImage: {
      src: "/work/ravena-beauty/lipstickpouch.jpg",
      alt: "Ravena lipstick packaging and a black and gold monogram pouch",
      width: 7012,
      height: 3000,
    },
  },
  {
    slug: "ninja-splash",
    title: "Ninja Splash",
    category: "Brand Identity",
    year: "TODO",
    importance: "featured",
    order: 4,
    composition: { span: 12 },
    accentColor: "#E8871E",
    coverImage: {
      src: "/work/ninja-splash/hero.jpg",
      alt: "Ninja Splash wordmark over a fresh fruit background",
      width: 7680,
      height: 4440,
    },
    overview:
      "Ninja Splash is a fruit juice brand aimed at a younger, energetic audience. A masked mascot gives the brand a character to build around, paired with a wordmark that stays legible whether it's stamped on a cup sleeve or blown up on a billboard.",
    role: "Brand & Visual Identity",
    sections: [
      {
        type: "full",
        caption: "Landing page concept.",
        images: [
          {
            src: "/work/ninja-splash/freshjuices.jpg",
            alt: "Ninja Splash fresh juices landing page mockup",
            width: 3556,
            height: 2000,
          },
        ],
      },
      {
        type: "grid",
        caption: "Wordmark and mascot variations.",
        images: [
          {
            src: "/work/ninja-splash/swatch.png",
            alt: "Ninja Splash wordmark in three colorways",
            width: 5760,
            height: 1320,
          },
          {
            src: "/work/ninja-splash/mascot.png",
            alt: "Ninja Splash mascot logo in three colorways",
            width: 5760,
            height: 2019,
          },
        ],
      },
      {
        type: "split",
        caption: "Stationery and packaging in use.",
        images: [
          {
            src: "/work/ninja-splash/envelope.jpg",
            alt: "Ninja Splash branded envelopes",
            width: 1920,
            height: 1080,
          },
          {
            src: "/work/ninja-splash/cups.jpg",
            alt: "Ninja Splash flavored juice cups",
            width: 1920,
            height: 1080,
          },
        ],
      },
    ],
    closingImage: {
      src: "/work/ninja-splash/teebillboard.jpg",
      alt: "Ninja Splash branded t-shirt and outdoor billboard",
      width: 10367,
      height: 4000,
    },
  },

  // ---------------------------------------------------------------
  // STANDARD — secondary showcases
  // ---------------------------------------------------------------
  {
    slug: "product-advertising",
    title: "Product Advertising",
    category: "Advertising Design",
    year: "TODO",
    importance: "standard",
    order: 5,
    composition: { span: 6 },
    coverImage: {
      src: "/work/product-advertising/ponds-teal.png",
      alt: "Pond's facial care product advertisement on teal background",
      width: 1080,
      height: 1080,
    },
    overview:
      "A set of e-commerce ad concepts built for product-led square placements — skincare, fragrance, and wearables. Each spot treats the product as the hero: a single subject, a tight color story, and just enough copy to support the shot rather than explain it.",
    sections: [],
    subsections: [
      {
        title: "Pond's Campaign",
        images: [
          {
            src: "/work/product-advertising/ponds-teal.png",
            alt: "Pond's facial care advertisement, teal treatment",
            width: 1080,
            height: 1080,
          },
          {
            src: "/work/product-advertising/ponds-purple.png",
            alt: "Pond's facial care advertisement, purple treatment",
            width: 1080,
            height: 1080,
          },
        ],
      },
      {
        title: "Prestige Smartwatch",
        images: [
          {
            src: "/work/product-advertising/prestige.png",
            alt: "Prestige smartwatch advertisement",
            width: 1080,
            height: 1080,
          },
        ],
      },
      {
        title: "Revlon",
        images: [
          {
            src: "/work/product-advertising/revlon.png",
            alt: "Revlon Rose Glow advertisement",
            width: 1799,
            height: 1799,
          },
        ],
      },
      {
        title: "Airox Earbuds",
        images: [
          {
            src: "/work/product-advertising/airox.png",
            alt: "Airox wireless earbuds advertisement",
            width: 1080,
            height: 1080,
          },
        ],
      },
    ],
  },
  {
    slug: "editorial-poster-design",
    title: "Editorial & Poster Design",
    category: "Poster & Key Art",
    year: "TODO",
    importance: "standard",
    order: 6,
    composition: { span: 6 },
    coverImage: {
      src: "/work/editorial-poster-design/shadow-warriors.png",
      alt: "The Shadow Warriors, original fantasy key art poster",
      width: 2480,
      height: 3508,
    },
    overview:
      "A collection of poster and key-art compositions exploring typography, lighting, and composite imagery at a cinematic scale. The originals below are self-directed concepts; the practice pieces reuse existing franchises purely as a design exercise — no client relationship exists behind either.",
    sections: [],
    subsections: [
      {
        title: "Original Concepts",
        images: [
          {
            src: "/work/editorial-poster-design/shadow-warriors.png",
            alt: "The Shadow Warriors, original fantasy key art poster",
            width: 2480,
            height: 3508,
          },
          {
            src: "/work/editorial-poster-design/redkeep.png",
            alt: "The Prince of Redkeep, original fantasy key art poster",
            width: 3508,
            height: 4961,
          },
          {
            src: "/work/editorial-poster-design/royal-mystery.png",
            alt: "The Royal Mystery, original fantasy key art poster",
            width: 3508,
            height: 4961,
          },
        ],
      },
      {
        title: "Poster Design Practice",
        images: [
          {
            src: "/work/editorial-poster-design/mortal-kombat.png",
            alt: "Mortal Kombat fan poster, design practice",
            width: 3508,
            height: 4961,
          },
          {
            src: "/work/editorial-poster-design/jon-snow.png",
            alt: "Jon Snow fan poster, design practice",
            width: 3508,
            height: 4961,
          },
          {
            src: "/work/editorial-poster-design/samurai.png",
            alt: "Samurai poster, design practice",
            width: 3508,
            height: 4961,
          },
          {
            src: "/work/editorial-poster-design/fashion-show.png",
            alt: "Fashion show poster, design practice",
            width: 3508,
            height: 4961,
          },
          {
            src: "/work/editorial-poster-design/roar.png",
            alt: "Roar, typography and compositing poster",
            width: 3508,
            height: 4961,
          },
        ],
      },
      {
        title: "Sports Campaign",
        images: [
          {
            src: "/work/editorial-poster-design/sports-orange.png",
            alt: "Bring the Heat basketball tournament poster, orange colorway",
            width: 2480,
            height: 3508,
          },
          {
            src: "/work/editorial-poster-design/sports-blue.png",
            alt: "Bring the Heat basketball tournament poster, blue colorway",
            width: 2480,
            height: 3508,
          },
          {
            src: "/work/editorial-poster-design/sports-football.png",
            alt: "Play the Next Level football tournament poster",
            width: 2480,
            height: 3508,
          },
        ],
      },
    ],
  },
  {
    slug: "photo-manipulation",
    title: "Photo Manipulation",
    category: "Retouching & Compositing",
    year: "TODO",
    importance: "standard",
    order: 7,
    composition: { span: 12 },
    coverImage: {
      src: "/work/photo-manipulation/double-exposure.jpg",
      alt: "Double exposure portrait composite, before and after",
      width: 5760,
      height: 3840,
    },
    overview:
      "A set of studio composites and retouching studies — double exposure, color grading, and detail retouching — built to show range across technical Photoshop work rather than a single visual style.",
    sections: [
      {
        type: "split",
        caption: "Double exposure composite.",
        images: [
          {
            src: "/work/photo-manipulation/double-exposure.jpg",
            alt: "Portrait double-exposed with a neon cityscape, before and after",
            width: 5760,
            height: 3840,
          },
        ],
      },
      {
        type: "grid",
        caption: "Character effect and color grade.",
        images: [
          {
            src: "/work/photo-manipulation/face-effect.jpg",
            alt: "Portrait with a painted scar character effect, before and after",
            width: 5760,
            height: 3300,
          },
          {
            src: "/work/photo-manipulation/color-retouch.jpg",
            alt: "Portrait color grading and skin retouching, before and after",
            width: 5760,
            height: 6894,
          },
        ],
      },
    ],
    closingImage: {
      src: "/work/photo-manipulation/fish-surreal.jpg",
      alt: "Surreal composite of an ocean scene inside a sliced orange",
      width: 5472,
      height: 3648,
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.importance === "featured")
    .sort((a, b) => a.order - b.order);
}

export function getStandardProjects(): Project[] {
  return projects
    .filter((p) => p.importance === "standard")
    .sort((a, b) => a.order - b.order);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((p) => p.slug === slug);
  const previous = ordered[(index - 1 + ordered.length) % ordered.length];
  const next = ordered[(index + 1) % ordered.length];
  return { previous, next };
}

/** Flattens every image on a project page, in visual order, for the image viewer. */
export function getProjectGalleryImages(project: Project) {
  const images = [project.coverImage];
  for (const section of project.sections) images.push(...section.images);
  if (project.subsections) {
    for (const sub of project.subsections) images.push(...sub.images);
  }
  if (project.closingImage) images.push(project.closingImage);
  return images;
}
