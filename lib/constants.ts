export const SITE_INFO = {
  name: "Velour & Comb",
  tagline:
    "Precision hair craft, clinical skincare, and unhurried body rituals.",
  description:
    "An editorial salon and wellness studio offering tailored hair artistry, clinical skin rituals, and restorative treatments — reserved online on your schedule.",
  address: {
    street: "418 Mercer Street, Suite 2B",
    neighborhood: "SoHo, New York, NY 10013",
  },
  contact: {
    phone: "+1 (212) 555-0194",
    phoneHref: "tel:+12125550194",
    email: "concierge@velourcomb.com",
    emailHref: "mailto:concierge@velourcomb.com",
  },
  hours: [
    { days: "Tue – Fri", hours: "9:30 AM – 8:00 PM" },
    { days: "Sat – Sun", hours: "10:00 AM – 6:30 PM" },
    { days: "Monday", hours: "Closed" },
  ],
  socials: [
    {
      name: "Instagram",
      handle: "@velourandcomb",
      href: "https://instagram.com",
    },
    {
      name: "Pinterest",
      handle: "@velourandcomb",
      href: "https://pinterest.com",
    },
    {
      name: "Facebook",
      handle: "Velour & Comb Studio",
      href: "https://facebook.com",
    },
  ],
} as const

export const PRIMARY_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
] as const

export const AUTH_NAV_LINKS = [
  { label: "Log in", href: "/login" },
  { label: "Get started", href: "/register" },
] as const

export interface ServiceCategoryPillar {
  name: string
  slug: string
  subtitle: string
}

export const SERVICE_CATEGORIES: readonly ServiceCategoryPillar[] = [
  {
    name: "Hair",
    slug: "Hair",
    subtitle: "Cuts, styling, coloring, treatments, scalp care",
  },
  {
    name: "Skin & Aesthetics",
    slug: "Skin & Aesthetics",
    subtitle: "Facials, peels, brightening, clinical skincare",
  },
  {
    name: "Nails",
    slug: "Nails",
    subtitle: "Manicures, pedicures, extensions, nail art",
  },
  {
    name: "Makeup & Occasion",
    slug: "Makeup & Occasion",
    subtitle: "Party glam, editorial, bridal & event packages",
  },
  {
    name: "Brows, Lashes & Grooming",
    slug: "Brows, Lashes & Grooming",
    subtitle: "Threading, waxing, brow/lash care, precision grooming",
  },
  {
    name: "Spa & Body",
    slug: "Spa & Body",
    subtitle: "Massages, aromatherapy, body scrubs, wellness rituals",
  },
] as const

export const BOOKING_TIME_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
] as const

export const SERVICE_CATEGORY_NAMES = SERVICE_CATEGORIES.map(
  (category) => category.slug
) as [string, ...string[]]
