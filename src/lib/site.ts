// Central site configuration. Single source of truth for the booking link,
// contact email, and primary navigation so CTAs never drift out of sync.

export const CALENDLY_URL =
  "https://calendly.com/francisco-r-outboundos/30min";

export const CONTACT_EMAIL = "francisco.r@outboundos.net";

export const NAV_LINKS = [
  { label: "Services", href: "#services", code: "S-100" },
  { label: "AI Workforce", href: "#workforce", code: "P-200" },
  { label: "Process", href: "#process", code: "R-300" },
  { label: "Pricing", href: "#engagements", code: "E-400" },
  { label: "FAQ", href: "#faq", code: "Q-600" },
] as const;
