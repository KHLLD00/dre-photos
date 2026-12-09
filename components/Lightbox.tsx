"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Marker from "@/components/Marker";
import { frameNo, type Photo } from "@/lib/photos";

type Props = {
  items: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function Lightbox({ items, index, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const current = items[index];
  const last = items.length - 1;

  const prev = () => onChange(index === 0 ? last : index - 1);
  const next = () => onChange(index === last ? 0 : index + 1);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === "ArrowRight") next();
    else if (e.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const end = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        end.focus();
      } else if (!e.shiftKey && document.activeElement === end) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Frame ${frameNo(current.id)}, ${current.category}`}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[60] flex flex-col bg-film text-paper"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 font-mono text-xs sm:px-8">
        <span>
          <span className="text-amber">{frameNo(current.id)}</span> / {current.category.toUpperCase()}
        </span>
        <div className="flex items-center gap-6">
          <span className="text-paper/60">
            {String(index + 1).padStart(2, "0")} OF {String(items.length).padStart(2, "0")}
          </span>
          <button ref={closeRef} type="button" onClick={onClose} className="py-2 hover:text-amber">
            CLOSE
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
          touchX.current = null;
        }}
      >
        <div key={current.id} className="develop pointer-events-none relative mx-auto h-full w-full max-w-5xl px-5 sm:px-20">
          <div className="relative h-full w-full">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous frame"
              className="absolute top-1/2 left-3 hidden -translate-y-1/2 p-3 hover:text-amber sm:block"
            >
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next frame"
              className="absolute top-1/2 right-3 hidden -translate-y-1/2 p-3 hover:text-amber sm:block"
            >
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      <p className="px-5 pt-4 text-center text-sm text-paper/70 sm:px-8">{current.alt}</p>

      <div ref={stripRef} className="flex gap-3 overflow-x-auto px-5 pt-4 pb-6 sm:justify-center sm:px-8">
        {items.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-index={i}
            onClick={() => onChange(i)}
            aria-label={`Show frame ${frameNo(p.id)}`}
            aria-current={i === index}
            className="relative shrink-0 p-1.5"
          >
            <span className="relative block h-16 w-12 overflow-hidden">
              <Image
                src={p.src}
                alt=""
                fill
                sizes="48px"
                className={`object-cover transition-opacity ${i === index ? "" : "opacity-50 hover:opacity-90"}`}
                style={{ objectPosition: p.focus }}
              />
            </span>
            {i === index && <Marker key={p.id} className="inset-0 h-full w-full" strokeWidth={3} />}
          </button>
        ))}
      </div>
    </div>
  );
}
