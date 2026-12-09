"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/site";
import logo from "@/assets/whatsapp-logo.svg";

export default function WhatsAppButton() {
  if (usePathname() === "/book") return null;

  return (
    <a
      href={whatsappLink("Hi DRe, I'd like to make a booking.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-ink/10 hover:ring-ink/30"
    >
      <Image src={logo} alt="" className="size-8" />
    </a>
  );
}
