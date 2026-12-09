import Link from "next/link";
import { formatPhone, site, whatsappLink } from "@/lib/site";

export default function BookingBlock() {
  return (
    <section className="flex flex-col gap-10 bg-ink p-8 text-paper sm:p-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="font-mono text-xs text-amber">AVAILABLE BY BOOKING ONLY</span>
        <h2 className="text-5xl leading-none font-extrabold tracking-tighter sm:text-6xl">
          Mark your date on the sheet.
        </h2>
        <p className="font-mono text-sm text-paper/70">
          CHAT OR CALL /{" "}
          {site.phones.map((phone, i) => (
            <span key={phone}>
              <a href={`tel:${phone}`} className="whitespace-nowrap text-paper hover:text-amber">
                {formatPhone(phone)}
              </a>
              {i < site.phones.length - 1 && " / "}
            </span>
          ))}
        </p>
      </div>
      <div className="flex flex-wrap gap-3 font-mono text-sm">
        <Link href="/book" className="bg-marker px-6 py-4 text-white hover:bg-paper hover:text-ink">
          BOOK A DATE
        </Link>
        <a
          href={whatsappLink("Hi DRe, I'd like to check your availability.")}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-paper px-6 py-4 hover:bg-paper hover:text-ink"
        >
          WHATSAPP
        </a>
      </div>
    </section>
  );
}
