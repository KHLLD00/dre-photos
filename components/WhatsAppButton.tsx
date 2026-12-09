"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppButton() {
  if (usePathname() === "/book") return null;

  return (
    <a
      href={whatsappLink("Hi DRe, I'd like to make a booking.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 bg-marker px-4 py-3 font-mono text-xs text-white shadow-lg hover:bg-ink"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
      </svg>
      WHATSAPP
    </a>
  );
}
