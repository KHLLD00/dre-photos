import Link from "next/link";
import { formatPhone, instagramUrl, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink pt-10 pb-24 font-mono text-xs text-muted">
      <div className="grid gap-8 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <span className="text-ink">{site.wordmark}</span>
          <span>{site.disciplines.join(" / ").toUpperCase()}</span>
          <span>{site.city.toUpperCase()} / READY TO TRAVEL</span>
        </div>
        <div className="flex flex-col gap-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-marker">
              {item.label.toUpperCase()}
            </Link>
          ))}
          <Link href="/book" className="hover:text-marker">
            BOOK
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <span>BOOKINGS ONLY. CHAT OR CALL</span>
          {site.phones.map((phone) => (
            <a key={phone} href={`tel:${phone}`} className="self-start text-ink hover:text-marker">
              {formatPhone(phone)}
            </a>
          ))}
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-marker">
            @{site.instagram.toUpperCase()}
          </a>
        </div>
      </div>
      <div className="mt-10 border-t border-ink/15 pt-4">
        © {new Date().getFullYear()} {site.wordmark}
      </div>
    </footer>
  );
}
