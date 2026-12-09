import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingBlock from "@/components/BookingBlock";
import { frameNo } from "@/lib/photos";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Wedding, event, portrait, lifestyle and Reels photography by ${site.name} in ${site.city}. Price on request.`,
};

const faqs = [
  {
    q: `Do you travel outside ${site.city}?`,
    a: "Yes. Send your date and location, and DRe will confirm availability and any travel costs before you book.",
  },
  {
    q: "How much does a shoot cost?",
    a: "Every booking gets its own quote, based on the service, the hours and the location. Send your details through the booking form or WhatsApp to get one.",
  },
  {
    q: "How far ahead should I book?",
    a: "As soon as you have a date. Weekends and wedding season fill up first.",
  },
  {
    q: "How is my date confirmed?",
    a: "Send the booking form or a WhatsApp message. Your date is held once DRe confirms the details with you.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-20 pt-10 sm:gap-28 sm:pt-14">
      <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <span className="font-mono text-xs text-muted">SERVICES / PRICE ON REQUEST</span>
          <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-tighter">
            What you can book.
          </h1>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5">
          Five kinds of work, all by booking. Pick one to send your date, or ask for a quote on WhatsApp.
        </p>
      </header>

      <div className="flex flex-col">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className="grid scroll-mt-28 gap-8 border-t border-ink py-12 sm:py-16 lg:grid-cols-12 lg:gap-12"
          >
            <figure className={`flex flex-col gap-2 lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden bg-film">
                <Image
                  src={s.photo.src}
                  alt={s.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: s.photo.focus }}
                />
              </div>
              <figcaption className="flex justify-between font-mono text-[11px] text-muted">
                <span>FRAME {frameNo(s.photo.id)}</span>
                <Link href={`/work?filter=${s.photo.category.toLowerCase()}`} className="hover:text-marker">
                  MORE {s.photo.category.toUpperCase()}
                </Link>
              </figcaption>
            </figure>

            <div className={`flex flex-col justify-center gap-6 lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
              <h2 id={`${s.slug}-title`} className="text-4xl leading-none font-extrabold tracking-tighter sm:text-6xl">
                {s.name}
              </h2>
              <p className="max-w-lg text-lg leading-relaxed text-muted">{s.line}</p>
              <ul className="flex flex-col border-t border-ink/20">
                {s.covers.map((item) => (
                  <li key={item} className="border-b border-ink/20 py-3 text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/book?service=${s.slug}`}
                  className="bg-ink px-6 py-4 font-mono text-sm text-paper hover:bg-marker"
                >
                  BOOK {s.name.split(" ")[0].toUpperCase()}
                </Link>
                <span className="font-mono text-xs text-muted">PRICE ON REQUEST</span>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="faq-heading" className="grid gap-8 lg:grid-cols-12">
        <h2 id="faq-heading" className="text-4xl font-extrabold tracking-tighter sm:text-5xl lg:col-span-4">
          Before you book
        </h2>
        <div className="flex flex-col border-t border-ink lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-ink">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="font-mono text-xl text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <BookingBlock />
    </div>
  );
}
