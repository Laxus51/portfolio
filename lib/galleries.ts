import type { ProjectImage } from "./types";

/** Logo Collection — a quiet visual pause, not a case study. */
export const logoCollection: ProjectImage[] = [
  {
    src: "/logos/royal-gates.png",
    alt: "Royal Gates Salon logo",
    width: 960,
    height: 480,
  },
  {
    src: "/logos/denim-rush.png",
    alt: "Denim Rush logo",
    width: 840,
    height: 530,
  },
  {
    src: "/logos/ravena.png",
    alt: "Ravena Beauty logo",
    width: 640,
    height: 480,
  },
  {
    src: "/logos/ninja-splash.png",
    alt: "Ninja Splash logo",
    width: 640,
    height: 563,
  },
];

export interface SocialCampaign {
  client: string;
  images: ProjectImage[];
}

/** Social Media Campaigns — grouped by client, presented as short spreads. */
export const socialCampaigns: SocialCampaign[] = [
  {
    client: "Truman's Coffee",
    images: [
      {
        src: "/social/trumans-coffee-1.png",
        alt: "Truman's Coffee social post, coffee bean concept",
        width: 1080,
        height: 1080,
      },
      {
        src: "/social/trumans-coffee-2.png",
        alt: "Truman's Coffee social post, product photography",
        width: 1080,
        height: 1080,
      },
    ],
  },
  {
    client: "Al Qalam Institute",
    images: [
      {
        src: "/social/al-qalam.jpg",
        alt: "Al Qalam Institute online Quran class advertisement",
        width: 4500,
        height: 4500,
      },
    ],
  },
  {
    client: "Naran Travel",
    images: [
      {
        src: "/social/naran-travel.png",
        alt: "Naran travel destination teaser post",
        width: 1080,
        height: 1080,
      },
    ],
  },
  {
    client: "Algorydhem",
    images: [
      {
        src: "/social/algorydhem-1.jpg",
        alt: "Algorydhem sponsorship engagement social post",
        width: 2880,
        height: 3061,
      },
    ],
  },
];

/** Print & Event Design — invitation and event collateral, supporting gallery. */
export const printEventDesign: ProjectImage[] = [
  {
    src: "/print-event/invitations-spread.jpg",
    alt: "A spread of wedding, gala, and conference invitation designs",
    width: 5760,
    height: 4176,
  },
];
