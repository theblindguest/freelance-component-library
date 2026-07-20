/**
 * content.ts — THE DATA LAYER.
 *
 * Types mirror what the UI consumes. Note the summary/detail split, which is
 * how a CMS is actually used: listing pages fetch lightweight SUMMARIES, while
 * a detail page fetches the FULL entry (with body rich text, etc.).
 *
 * Today the data is local mock data. When you pick a CMS you rewrite only the
 * function bodies — fetch entries, map them into these same types. Pages and
 * components don't change. (Rich-text `body` arrives as HTML here; most CMSs
 * give structured rich text you'd render with their renderer or convert to
 * HTML. Sanitise first if any content is user-generated.)
 *
 * All copy below is placeholder lorem ipsum and every person named is invented.
 * Swap it for the client's real content when the CMS goes in.
 */

import type { ImageMetadata } from "astro";

import sportsImg from "../assets/images/services/sports.jpg";
import rehabImg from "../assets/images/services/rehab.jpg";
import pilatesImg from "../assets/images/services/pilates.jpg";
import womensHealthImg from "../assets/images/services/womens-health.jpg";
import shockwaveImg from "../assets/images/services/shockwave.jpg";
import massageImg from "../assets/images/services/massage.jpg";

import delaneyImg from "../assets/images/team/delaney.jpg";
import vennImg from "../assets/images/team/venn.jpg";
import marshImg from "../assets/images/team/marsh.jpg";
import rennerImg from "../assets/images/team/renner.jpg";

import marathonImg from "../assets/images/blog/marathon.jpg";
import skiImg from "../assets/images/blog/ski.jpg";
import gardenImg from "../assets/images/blog/garden.jpg";

/* ===== Animated Banner =========================================================== */
export interface AnimatedBannerContent {
  heading: string;
  subheading?: string;
  variant?: "orbit" | "shimmer";
  align?: "center" | "left";
}

/* ===== Services =========================================================== */
export interface ServiceSummary {
  slug: string;
  title: string;
  description: string;
  image?: ImageMetadata;
  imageAlt?: string;
}
export interface Service extends ServiceSummary {
  body: string; // rich-text HTML
  bookingUrl?: string;
}

/* ===== Team =============================================================== */
export interface TeamMemberSummary {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: ImageMetadata;
}
export interface TeamMember extends TeamMemberSummary {
  body: string; // rich-text HTML
  qualifications: string[];
  specialisations: string[];
}

/* ===== Blog =============================================================== */
export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image?: ImageMetadata;
  imageAlt?: string;
  isNew?: boolean;
}
export interface BlogPost extends BlogPostSummary {
  body: string; // rich-text HTML
  authorRole?: string;
}

/* ===== Testimonials ======================================================= */
export interface Testimonial {
  quote: string;
  author: string;
  context?: string;
  source?: string;
  timeAgo?: string;
  rating?: number;
}

/* --------------------------------------------------------------------------
 * Mock data (full entities). A CMS adapter would produce these objects.
 * ------------------------------------------------------------------------ */

const services: Service[] = [
  {
    slug: "sports-physiotherapy",
    title: "Lorem Ipsum Dolor",
    description:
      "Sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    image: sportsImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
<h2>Nisi ut aliquip</h2>
<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident.</p>
<ul><li>Sunt in culpa qui officia deserunt</li><li>Mollit anim id est laborum</li><li>Sed ut perspiciatis unde omnis</li></ul>`,
  },
  {
    slug: "rehabilitation",
    title: "Consectetur Adipiscing",
    description:
      "Eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim.",
    image: rehabImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.</p>
<p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>`,
  },
  {
    slug: "pilates",
    title: "Tempor Incididunt",
    description:
      "Ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
    image: pilatesImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.</p>
<p>Et dolore magnam aliquam quaerat voluptatem, ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit.</p>`,
  },
  {
    slug: "womens-health",
    title: "Magna Aliqua Enim",
    description:
      "Ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    image: womensHealthImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.</p>`,
  },
  {
    slug: "shockwave-therapy",
    title: "Veniam Quis Nostrud",
    description:
      "Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: shockwaveImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>Excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi id est laborum et dolorum fuga.</p>`,
  },
  {
    slug: "sports-massage",
    title: "Ullamco Laboris Nisi",
    description:
      "Aliquip ex ea commodo consequat, duis aute irure dolor reprehenderit.",
    image: massageImg,
    imageAlt: "Todo",
    bookingUrl: "/book",
    body: `<p>Nam libero tempore cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus omnis voluptas.</p>`,
  },
];

const team: TeamMember[] = [
  {
    slug: "marcus-delaney",
    name: "Marcus Delaney",
    role: "Physiotherapy Director",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod.",
    image: delaneyImg,
    qualifications: [
      "Lorem ipsum dolor sit",
      "Amet consectetur adipiscing",
      "Elit sed do eiusmod",
      "Tempor incididunt ut labore",
    ],
    specialisations: [
      "Dolore magna aliqua",
      "Ut enim ad minim",
      "Veniam quis nostrud",
      "Exercitation ullamco",
    ],
    body: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</p>
<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident sunt in culpa.</p>`,
  },
  {
    slug: "priya-venn",
    name: "Priya Venn",
    role: "Physiotherapist",
    bio: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt labore.",
    image: vennImg,
    qualifications: [
      "Lorem ipsum dolor sit",
      "Amet consectetur adipiscing",
      "Elit sed do eiusmod",
    ],
    specialisations: [
      "Tempor incididunt",
      "Ut labore et dolore",
      "Magna aliqua enim",
    ],
    body: `<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.</p>`,
  },
  {
    slug: "elena-marsh",
    name: "Elena Marsh",
    role: "Physiotherapist",
    bio: "Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
    image: marshImg,
    qualifications: [
      "Lorem ipsum dolor sit",
      "Amet consectetur adipiscing",
      "Elit sed do eiusmod",
    ],
    specialisations: [
      "Ad minim veniam",
      "Quis nostrud exercitation",
      "Ullamco laboris nisi",
    ],
    body: `<p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>`,
  },
  {
    slug: "tobias-renner",
    name: "Tobias Renner",
    role: "Physiotherapist",
    bio: "Ut labore et dolore magna aliqua, ut enim ad minim veniam quis.",
    image: rennerImg,
    qualifications: ["Lorem ipsum dolor sit", "Amet consectetur adipiscing"],
    specialisations: [
      "Aliquip ex ea commodo",
      "Consequat duis aute",
      "Irure dolor reprehenderit",
    ],
    body: `<p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.</p>`,
  },
];

const posts: BlogPost[] = [
  {
    slug: "post-marathon-recovery",
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt:
      "Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    date: "12 May 2026",
    author: "Isla Fenwick",
    authorRole: "Physiotherapist",
    image: marathonImg,
    imageAlt: "Todo",
    isNew: true,
    body: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
<h2>Ullamco laboris nisi</h2>
<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident.</p>
<h2>Sunt in culpa qui officia</h2>
<p>Deserunt mollit anim id est laborum, sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam.</p>`,
  },
  {
    slug: "ski-season-prep",
    title: "Consectetur Adipiscing Elit Sed Do",
    excerpt:
      "Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad.",
    date: "14 Feb 2026",
    author: "Elena Marsh",
    authorRole: "Physiotherapist",
    image: skiImg,
    imageAlt: "Todo",
    body: `<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi.</p>
<h2>Architecto beatae vitae</h2>
<p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>`,
  },
  {
    slug: "gardening-injuries",
    title: "Tempor Incididunt Ut Labore Et Dolore",
    excerpt:
      "Magna aliqua, ut enim ad minim veniam quis nostrud exercitation ullamco.",
    date: "16 Jan 2026",
    author: "Elena Marsh",
    authorRole: "Physiotherapist",
    image: gardenImg,
    imageAlt: "Todo",
    body: `<p>Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore.</p>
<h2>Magnam aliquam quaerat</h2>
<p>Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.</p>`,
  },
];

/* --------------------------------------------------------------------------
 * Public API. Summary mappers strip the heavy fields for listings.
 * ------------------------------------------------------------------------ */
const toServiceSummary = ({
  body,
  bookingUrl,
  ...s
}: Service): ServiceSummary => s;
const toMemberSummary = ({
  body,
  qualifications,
  specialisations,
  ...m
}: TeamMember): TeamMemberSummary => m;
const toPostSummary = ({ body, authorRole, ...p }: BlogPost): BlogPostSummary =>
  p;

export async function getServices(): Promise<ServiceSummary[]> {
  return services.map(toServiceSummary);
}
export async function getService(slug: string): Promise<Service | undefined> {
  return services.find((s) => s.slug === slug);
}

export async function getTeam(): Promise<TeamMemberSummary[]> {
  return team.map(toMemberSummary);
}
export async function getTeamMember(
  slug: string,
): Promise<TeamMember | undefined> {
  return team.find((m) => m.slug === slug);
}

export async function getPosts(limit?: number): Promise<BlogPostSummary[]> {
  const list = posts.map(toPostSummary);
  return limit ? list.slice(0, limit) : list;
}
export async function getPost(slug: string): Promise<BlogPost | undefined> {
  return posts.find((p) => p.slug === slug);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return [
    {
      quote:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud.",
      author: "R. K.",
      context: "Lorem Ipsum",
      source: "Google Review",
      timeAgo: "a month ago",
      rating: 5,
    },
    {
      quote:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore.",
      author: "Marisol Vanterpool",
      context: "Dolor Sit Amet",
      source: "Google Review",
      timeAgo: "3 days ago",
      rating: 5,
    },
    {
      quote:
        "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.",
      author: "Gareth Holloway",
      context: "Consectetur Adipiscing",
      source: "Google Review",
      timeAgo: "2 weeks ago",
      rating: 5,
    },
  ];
}

/* ===== AnimatedBanner ============================================================ */
export async function getAnimatedBanner(): Promise<AnimatedBannerContent> {
  return {
    heading: "Lorem ipsum. Dolor sit amet.",
    subheading:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua — ut enim ad minim veniam, quis nostrud exercitation.",
    align: "center", // also takes 'left'
  };
}

/* ===== Pricing ============================================================ */
export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
  badge?: string;
}

export async function getPricingPlans(): Promise<PricingPlan[]> {
  return [
    {
      name: "Lorem Ipsum",
      price: "£75",
      period: "60 min",
      description: "Dolor sit amet consectetur",
      features: [
        "Adipiscing elit sed do",
        "Eiusmod tempor incididunt",
        "Ut labore et dolore magna",
      ],
      cta: { label: "Book Assessment", href: "/book" },
    },
    {
      name: "Dolor Sit Amet",
      price: "£65",
      period: "45 min",
      description: "Adipiscing elit sed eiusmod",
      features: [
        "Aliqua ut enim ad minim",
        "Veniam quis nostrud",
        "Exercitation ullamco laboris",
      ],
      cta: { label: "Book Follow-Up", href: "/book" },
      featured: true,
      badge: "Most popular",
    },
    {
      name: "Consectetur Elit",
      price: "£348",
      period: "6 sessions",
      description: "Tempor incididunt ut labore",
      features: [
        "Nisi ut aliquip ex ea",
        "Commodo consequat duis",
        "Aute irure dolor in",
      ],
      cta: { label: "Buy Package", href: "/book" },
    },
  ];
}

/* ===== FAQ ================================================================ */
export interface FaqItem {
  question: string;
  answer: string;
}

export async function getFaqs(): Promise<FaqItem[]> {
  return [
    {
      question: "Lorem ipsum dolor sit amet?",
      answer:
        "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    },
    {
      question: "Ut enim ad minim veniam?",
      answer:
        "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    },
    {
      question: "Duis aute irure dolor in reprehenderit?",
      answer:
        "Voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.",
    },
    {
      question: "Excepteur sint occaecat cupidatat?",
      answer:
        "Non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    },
  ];
}
