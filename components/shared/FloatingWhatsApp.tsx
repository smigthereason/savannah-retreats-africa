import { FaWhatsapp } from "react-icons/fa6";
import { businessContact } from "@/lib/business-contact";

/** Direct reservations chat, mounted once for public routes only. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={businessContact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Savannah Retreats Africa on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className="fixed z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C4A] text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-[#075E54] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C4A]"
      style={{
        right: "calc(1rem + env(safe-area-inset-right, 0px))",
        bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <FaWhatsapp size={30} aria-hidden="true" focusable="false" />
    </a>
  );
}
