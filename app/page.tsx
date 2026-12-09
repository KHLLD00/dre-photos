import Image from "next/image";
import Link from "next/link";
import BookingBlock from "@/components/BookingBlock";
import Marker from "@/components/Marker";
import ServiceCard from "@/components/ServiceCard";
import { frameNo, photo, photos } from "@/lib/photos";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const selects = photos.filter((p) => p.id !== "lifestyle-bauchi-pearl-of-tourism");
const circled = ["wedding-floral-canopy", "portrait-traditional-attire"];
const bauchi = photo("lifestyle-bauchi-pearl-of-tourism");

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pt-10 sm:gap-28 sm:pt-14">
      <header className="flex flex-col gap-8">
        <div className="flex flex-wrap justify-between gap-3 font-mono text-xs text-muted">
          <span>ROLL 2026 / {site.disciplines.join(", ").toUpperCase()}</span>
          <span>{site.city.toUpperCase()}, NG / READY TO TRAVEL</span>
        </div>
        <h1 className="text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.92] font-extrabold tracking-tighter">
          Every frame,
          <br />
          chosen by hand.
        </h1>
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
          <Link href="/book" className="bg-ink px-6 py-4 text-paper hover:bg-marker">
            BOOK A DATE
          </Link>
          <Link href="/work" className="border border-ink px-6 py-4 hover:bg-ink hover:text-paper">
            SEE THE WORK
          </Link>
        </div>
      </header>

      <section aria-label="Selected frames" className="-mx-5 flex flex-col gap-4 bg-film px-5 pt-5 pb-6 sm:mx-0 sm:px-6">
        <div className="flex justify-between font-mono text-[11px] text-amber">
          <span>DRE 400 / SELECTS</span>
          <span>{selects.length} FRAMES</span>
        </div>
        <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
          {selects.map((p) => (
            <Link key={p.id} href="/work" className="group relative flex flex-col gap-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 190px, (min-width: 640px) 25vw, 33vw"
                  placeholder="blur"
                  className="object-cover transition-opacity group-hover:opacity-80"
                  style={{ objectPosition: p.focus }}
                />
              </div>
              {circled.includes(p.id) && (
                <Marker className="-top-2 -left-2 h-[calc(100%-0.5rem)] w-[calc(100%+1rem)]" strokeWidth={3} />
              )}
              <span className="flex justify-between font-mono text-[10px] text-paper/60">
                <span>{frameNo(p.id)}</span>
                <span className="hidden sm:inline">{p.category.toUpperCase()}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <span className="font-mono text-xs text-muted lg:col-span-3">INDEX / ABOUT</span>
        <p className="text-2xl leading-snug font-medium tracking-tight sm:text-3xl lg:col-span-9">
          {site.name} photographs weddings, events, portraits and lifestyle stories, with Reels for the
          moments that need motion. Based in {site.city}, ready to travel, available by booking only.
        </p>
      </section>

      <section aria-labelledby="services-heading" className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-6 border-b border-ink pb-4">
          <h2 id="services-heading" className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Services
          </h2>
          <span className="font-mono text-xs text-muted">{services.length} ON THE SHEET</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              className={i === 0 ? "lg:col-span-2" : ""}
              sizes={i === 0 ? "(min-width: 1024px) 800px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
            />
          ))}
        </div>
        <Link
          href="/services"
          className="flex items-center gap-3 self-center bg-marker px-8 py-4 font-mono text-sm text-white hover:bg-ink"
        >
          VIEW ALL SERVICES
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </section>

      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/5] lg:col-span-5">
          <Image
            src={bauchi.src}
            alt={bauchi.alt}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <span className="font-mono text-xs text-muted">BASE / {site.city.toUpperCase()}, NG</span>
          <h2 className="text-5xl leading-none font-extrabold tracking-tighter sm:text-6xl">
            Based in {site.city}.
            <br />
            Booked anywhere.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Ready to travel for weddings, events and shoots. Send your date and location and DRe will confirm
            availability and travel before you book.
          </p>
          <Link href="/book" className="self-start border-b border-ink pb-1 font-mono text-sm hover:text-marker">
            CHECK A DATE
          </Link>
        </div>
      </section>

      <BookingBlock />
    </div>
  );
}
