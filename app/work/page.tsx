import type { Metadata } from "next";
import BookingBlock from "@/components/BookingBlock";
import WorkGallery from "@/components/WorkGallery";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Weddings, events, portraits and lifestyle photography by ${site.name}, based in ${site.city}.`,
};

export default function WorkPage() {
  return (
    <div className="flex flex-col gap-20 pt-10 sm:gap-28 sm:pt-14">
      <section>
        <header className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <span className="font-mono text-xs text-muted">WORK / {photos.length} FRAMES ON THE ROLL</span>
            <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-tighter">
              The full roll.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5">
            Weddings, convocations, studio sessions and portraits made in and around {site.city}. Open any
            frame to see it full size.
          </p>
        </header>
        <WorkGallery />
      </section>
      <BookingBlock />
    </div>
  );
}
