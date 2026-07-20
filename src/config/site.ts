/**
 * site.ts — site-wide configuration consumed by the Base layout (Header +
 * Footer). Keep all "chrome" content here so pages stay focused on their
 * own content. For a new client, most of a rebrand is this file + theme.css.
 */
import type { NavConfigItem } from "../lib/navigation";
import type { IconName } from "../lib/icons";

/**
 * Header navigation. An item becomes a dropdown by giving it EITHER a static
 * `children: [...]` array, OR a `childrenSource` key resolved from live data in
 * lib/navigation.ts (e.g. "services" lists every service). Plain items are links.
 */
const nav: NavConfigItem[] = [
  { label: "Services", href: "/services", childrenSource: "services" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog", badge: "New" },
  { label: "Contact", href: "/contact" },
];

/**
 * Footer social links. `icon` is a key from src/lib/icons.ts (add brand marks
 * there); the Footer renders it in a circular icon button.
 */
const social: { label: string; href: string; icon: IconName }[] = [
  { label: "Facebook", href: "https://www.facebook.com/MyPhysio/", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/myphysioldn/", icon: "instagram" },
  { label: "X", href: "https://x.com/myphysioldn", icon: "x-twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/myphysio", icon: "linkedin" },
];

export const site = {
  name: "MyPhysio",
  url: "https://myphysio.co.uk",
  description:
    "Expert physiotherapy, sports massage and clinical Pilates in Earlsfield and Wimbledon. Specialised care for sports injuries, back pain, rehabilitation and more.",

  // Header
  logoText: "MyPhysio",
  // logoSrc: '/logo.svg',           // uncomment to use an image logo
  nav,
  cta: { label: "Book Now", href: "/contact" },
  announcement:
    "Bank Holiday Notice: both clinics are closed Monday 26th May. We reopen Tuesday 27th.",

  // Footer
  social,
  footerLinks: [
    {
      title: "Quick Links",
      links: [
        { label: "Our Services", href: "/services" },
        { label: "Meet the Team", href: "/team" },
        { label: "Blog", href: "/blog" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ],
  clinics: [
    {
      name: "Earlsfield Clinic",
      lines: [
        "11 Smith's Yard, Summerley Street",
        "Earlsfield, London, SW18 4HR",
      ],
      phone: "020 8879 1555",
    },
    {
      name: "Wimbledon Clinic",
      lines: ["35A High Street", "Wimbledon, London, SW19 5BY"],
      phone: "020 8946 2800",
    },
  ],
  email: "enquiries@myphysio.co.uk",
  hours: ["Mon–Fri: 7:30am – 8pm", "Sat: 8:30am – 1:30pm", "Sun: Closed"],
  insurers: [
    "BUPA",
    "AXA PPP",
    "Vitality",
    "Aviva",
    "WPA",
    "Cigna",
    "Simply Health",
    "Allianz",
  ],
  // legal: restore these once the pages exist:
  // { label: 'Terms', href: '/terms' },
  // { label: 'Privacy', href: '/privacy-policy' },
  // { label: 'Cookies', href: '/cookie-policy' },
  // { label: 'Accessibility', href: '/accessibility' },
  legal: [],
};

export type Site = typeof site;
