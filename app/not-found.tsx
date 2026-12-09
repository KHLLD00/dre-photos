import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col gap-8 py-24 sm:py-32">
      <span className="font-mono text-xs text-muted">404 / FRAME NOT FOUND</span>
      <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-tighter">
        This frame isn&apos;t
        <br />
        on the roll.
      </h1>
      <p className="max-w-md text-lg leading-relaxed text-muted">
        The page may have moved, or the link has a typo. Start from the work, or send your date.
      </p>
      <div className="flex flex-wrap gap-3 font-mono text-sm">
        <Link href="/work" className="bg-ink px-6 py-4 text-paper hover:bg-marker">
          SEE THE WORK
        </Link>
        <Link href="/book" className="border border-ink px-6 py-4 hover:bg-ink hover:text-paper">
          BOOK A DATE
        </Link>
      </div>
    </section>
  );
}
