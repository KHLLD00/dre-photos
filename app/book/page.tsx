import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book",
  description: `Book ${site.name} for weddings, events, portraits, lifestyle shoots and Reels. Send your date on WhatsApp.`,
};

export default function BookPage() {
  return (
    <div className="flex flex-col gap-14 pt-10 sm:pt-14">
      <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <span className="font-mono text-xs text-muted">BOOK / AVAILABLE BY BOOKING ONLY</span>
          <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-tighter">
            Send your date.
          </h1>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5">
          Fill in the slip and it becomes a WhatsApp message to DRe. He replies with availability and a quote.
        </p>
      </header>
      <BookingForm />
    </div>
  );
}
