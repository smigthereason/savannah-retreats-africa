import { socialLinks } from "@/lib/business-contact";
import type { IconType } from "react-icons";
import { FaInstagram, FaTiktok, FaFacebookF, FaThreads } from "react-icons/fa6";

const socialIcons: Record<string, IconType> = {
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
  Threads: FaThreads,
};

type SocialLinksProps = {
  tone?: "dark" | "light";
  className?: string;
};

/** Public profile links, styled to fit the existing editorial design. */
export default function SocialLinks({
  tone = "dark",
  className = "",
}: SocialLinksProps) {
  const textClass = tone === "dark"
    ? "border-linen/25 text-linen/90 hover:border-ochre hover:text-ochre focus-visible:outline-linen"
    : "border-umber/20 text-umber hover:border-ochre hover:text-ochre focus-visible:outline-umber";

  return (
    <ul
      aria-label="Savannah Retreats Africa on social media"
      className={`flex flex-wrap items-center gap-3 ${className}`}
    >
      {socialLinks.map(({ label, href }) => {
        const Icon = socialIcons[label];

        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Savannah Retreats Africa on ${label} (opens in a new tab)`}
              title={label}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${textClass}`}
            >
              {Icon ? <Icon size={19} aria-hidden="true" focusable="false" /> : label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
