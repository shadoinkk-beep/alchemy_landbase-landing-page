"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

const projectNames: Record<string, string> = {
  "/projects/ananta": "Ananta Farms",
  "/projects/whisperingwoods": "Whispering Woods",
};

export default function WhatsAppButton() {
  const pathname = usePathname();
  const project = projectNames[pathname.replace(/\/$/, "")];
  const message = project
    ? `Hi Alchemy Landbase! I’m interested in ${project}. Could you share the pricing and availability?`
    : "Hi Alchemy Landbase! Could you share details about your farmhouse projects, pricing and availability?";

  return (
    <a
      href={`https://wa.me/919193306155?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Alchemy Landbase on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className="whatsapp-contact fixed z-[18] flex items-center justify-center rounded-full bg-[#128C4B] text-white shadow-lg ring-2 ring-white transition-colors hover:bg-[#075E54] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark"
    >
      <FaWhatsapp aria-hidden="true" className="size-7 sm:size-8" />
    </a>
  );
}
