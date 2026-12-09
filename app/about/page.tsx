import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingBlock from "@/components/BookingBlock";
import { photo } from "@/lib/photos";
import { instagramUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a ${site.city}-based photographer for weddings, events, portraits, lifestyle and Reels.`,
};

const bauchi = photo("lifestyle-bauchi-pearl-of-tourism");
const studio = photo("portrait-headwrap-closeup");
const evening = photo("portrait-traditional-attire");

const steps = [
  { title: "Send your date", body: "Use the booking form or WhatsApp. Include the service, date and location." },
  { title: "Get a quote", body: "DRe replies with availability and a price for your shoot." },
  { title: "Confirm", body: "Agree the details and your date is held for you." },
  { title: "Shoot and receive", body: "On the day, DRe shoots. Afterwards, you get your edited photos." },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 pt-10 sm:gap-28 sm:pt-14">
      <header className="flex flex-col gap-6">
        <span className="font-mono text-xs text-muted">ABOUT / {site.wordmark}</span>
        <h1 className="text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.92] font-extrabold tracking-tighter">
          Made in {site.city}.
          <br />
          Shot anywhere.
        </h1>
      </header>

      <section className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <figure className="flex flex-col gap-2 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-film">
            <Image src={bauchi.src} alt={bauchi.alt} fill sizes="(min-width: 1024px) 480px, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <figcaption className="font-mono text-[11px] text-muted">BAUCHI, PEARL OF TOURISM / A SERIES BY DRe</figcaption>
        </figure>

        <div className="flex flex-col gap-6 text-lg leading-relaxed lg:col-span-6 lg:col-start-7 lg:pt-6">
          <p className="text-2xl leading-snug font-medium tracking-tight sm:text-3xl">
            {site.name} is a photographer based in {site.city}. He shoots weddings, events, portraits and
            lifestyle work, and makes Reels for the moments that need motion.
          </p>
          <p className="text-muted">
            His frames move between two kinds of light. In the studio it is shaped and deliberate, built to show
            skin, fabric and detail. Out at convocations, weddings and night shows it is whatever the room gives
            him, and he works with it.
          </p>
          <p className="text-muted">
            He works by booking only, so every shoot gets his full attention, and he is ready to travel when the
            job is outside {site.city}.
          </p>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="self-start border-b border-ink pb-1 font-mono text-sm hover:text-marker">
            SEE MORE ON INSTAGRAM @{site.instagram.toUpperCase()}
          </a>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:gap-6">
        {[studio, evening].map((p) => (
          <div key={p.id} className="relative aspect-[4/5] overflow-hidden bg-film">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1280px) 600px, 50vw" placeholder="blur" className="object-cover" style={{ objectPosition: p.focus }} />
          </div>
        ))}
      </section>

      <section aria-labelledby="process-heading" className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-6 border-b border-ink pb-4">
          <h2 id="process-heading" className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
            How booking works
          </h2>
          <Link href="/book" className="hidden font-mono text-xs hover:text-marker sm:block">
            START WITH STEP 1
          </Link>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3">
              <span className="font-mono text-xs text-marker">STEP {i + 1}</span>
              <h3 className="text-2xl font-extrabold tracking-tight">{s.title}</h3>
              <p className="leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <BookingBlock />
    </div>
  );
}
