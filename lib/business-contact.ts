// Approved public contact details for Savannah Retreats Africa.
// Keep the display format and dialable E.164 number together.
// This module is safe to import from either server or client components.
const phoneE164 = "+15096385729";

export const businessContact = {
  phone: "+1 (509) 638-5729",
  phoneE164,
  phoneHref: `tel:${phoneE164}`,
  // The team confirmed that this reservations number accepts WhatsApp.
  whatsappHref: `https://wa.me/${phoneE164.slice(1)}`,
  email: "info@savannahretreatsafrica.com",
};

// Only include channels supplied by the Savannah team. Remove tracking
// parameters from direct profiles; retain Facebook's supplied share URL
// until the team provides its canonical page/profile URL.
export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/savannah_retreats_africa/",
    canonicalProfile: true,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@savannahretreatsafrica",
    canonicalProfile: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1A18ci7U5x/",
    canonicalProfile: false,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@savannah_retreats_africa",
    canonicalProfile: true,
  },
];
