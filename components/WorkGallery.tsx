"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Lightbox from "@/components/Lightbox";
import Marker from "@/components/Marker";
import { frameNo, photos, type Category } from "@/lib/photos";

const categories: Category[] = ["Weddings", "Events", "Portraits", "Lifestyle"];
type Filter = "all" | Category;

const filters: { value: Filter; label: string; count: number }[] = [
  { value: "all", label: "All", count: photos.length },
  ...categories.map((c) => ({ value: c, label: c, count: photos.filter((p) => p.category === c).length })),
];

export default function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("filter");
    const match = categories.find((c) => c.toLowerCase() === param);
    if (match) setFilter(match);
  }, []);

  function pick(value: Filter) {
    setFilter(value);
    const url = value === "all" ? "/work" : `/work?filter=${value.toLowerCase()}`;
    window.history.replaceState(null, "", url);
  }

  const items = filter === "all" ? photos : photos.filter((p) => p.category === filter);

  return (
    <>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 border-y border-ink py-3 font-mono text-[13px] sm:w-full sm:gap-6">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => pick(f.value)}
              aria-pressed={filter === f.value}
              className={`relative px-4 py-3 ${filter === f.value ? "text-marker" : "hover:text-marker"}`}
            >
              {f.label.toUpperCase()} <span className="text-muted">({f.count})</span>
              {filter === f.value && <Marker key={f.value} className="-inset-x-1 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+8px)]" strokeWidth={2} />}
            </button>
          ))}
        </div>
      </div>

      <div key={filter} className="develop mt-10 columns-2 gap-3 sm:gap-6 lg:columns-3">
        {items.map((p, i) => (
          <figure key={p.id} className="mb-6 break-inside-avoid sm:mb-8">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open frame ${frameNo(p.id)}: ${p.alt}`}
              className="group block w-full overflow-hidden bg-film"
            >
              <Image
                src={p.src}
                alt={p.alt}
                sizes="(min-width: 1024px) 400px, 50vw"
                placeholder="blur"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="mt-2 flex justify-between font-mono text-[11px] text-muted">
              <span>{frameNo(p.id)}</span>
              <span>{p.category.toUpperCase()}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
